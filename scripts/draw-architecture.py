"""Generate the four architectural diagrams in docs/ using Python 3 stdlib."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from xml.etree import ElementTree as ET


DOCS = Path(__file__).resolve().parents[1] / "docs"
FONT = "'Microsoft YaHei', 'PingFang SC', 'Segoe UI', 'Noto Sans CJK SC', sans-serif"
MONO = "'Cascadia Mono', 'Consolas', 'SFMono-Regular', ui-monospace, monospace"

# Palette — clean light technical blueprint
BG = "#f8fafc"
HEADER_BG = "#0f172a"
HEADER_FG = "#f8fafc"
HEADER_SUB = "#cbd5e1"
LEGEND_BG = "#ffffff"
LEGEND_BORDER = "#e2e8f0"
INK = "#0f172a"
BODY = "#334155"
MUTED = "#64748b"
CARD_BG = "#ffffff"
CARD_BORDER = "#cbd5e1"

# Node kind styles: (accent, badge_bg, badge_fg, border, header_tint)
NODE_STYLES = {
    "DATA": ("#1d4ed8", "#dbeafe", "#1e40af", "#93c5fd", "#eff6ff"),
    "MODULE": ("#0f766e", "#ccfbf1", "#115e59", "#99f6e4", "#f0fdfa"),
    "THREAD": ("#5b21b6", "#ede9fe", "#4c1d95", "#c4b5fd", "#f5f3ff"),
    "ASSET": ("#b45309", "#fef3c7", "#92400e", "#fcd34d", "#fffbeb"),
    "OUTPUT": ("#047857", "#d1fae5", "#065f46", "#6ee7b7", "#ecfdf5"),
}

# Zone styles: (fill, stroke, title_bg, title_fg)
ZONE_STYLES = {
    "main": ("#f1f5f9", "#94a3b8", "#334155", "#ffffff"),
    "worker": ("#f5f3ff", "#a78bfa", "#5b21b6", "#ffffff"),
    "contract": ("#eff6ff", "#60a5fa", "#1d4ed8", "#ffffff"),
    "output": ("#ecfdf5", "#34d399", "#047857", "#ffffff"),
    "upstream": ("#fff7ed", "#fb923c", "#c2410c", "#ffffff"),
    "site": ("#f0fdfa", "#2dd4bf", "#0f766e", "#ffffff"),
    "broken": ("#fef2f2", "#f87171", "#b91c1c", "#ffffff"),
}

# Edge styles: (color, dasharray, width, marker_id, pill_border, pill_fg)
EDGE_STYLES = {
    "flow": ("#334155", None, 2.2, "arrow-flow", "#94a3b8", "#1e293b"),
    "dep": ("#2563eb", "6 4", 1.9, "arrow-dep", "#93c5fd", "#1d4ed8"),
    "repr": ("#6d28d9", None, 2.5, "arrow-repr", "#c4b5fd", "#5b21b6"),
    "event": ("#0f766e", "5 4", 2.0, "arrow-event", "#5eead4", "#115e59"),
    "warn": ("#dc2626", "6 4", 2.2, "arrow-warn", "#fca5a5", "#b91c1c"),
}


def el(parent: ET.Element, tag: str, **attrs: object) -> ET.Element:
    clean = {k.replace("_", "-"): str(v) for k, v in attrs.items() if v is not None}
    return ET.SubElement(parent, tag, clean)


def approx_text_width(text: str, font_size: float) -> float:
    """Estimate rendered pixel width for mixed CJK / ASCII strings."""
    units = 0.0
    for ch in text:
        code = ord(ch)
        if code > 0x2E80:
            units += 1.02
        elif ch in "ilI1.,:;|!()[] ":
            units += 0.36
        elif ch.isupper() or ch in "WM@#%&":
            units += 0.68
        else:
            units += 0.56
    return units * font_size


@dataclass
class Box:
    x: float
    y: float
    w: float
    h: float

    @property
    def cx(self) -> float:
        return self.x + self.w / 2

    @property
    def cy(self) -> float:
        return self.y + self.h / 2

    @property
    def right(self) -> float:
        return self.x + self.w

    @property
    def bottom(self) -> float:
        return self.y + self.h


class Diagram:
    def __init__(self, number: str, title: str, subtitle: str, width: int, height: int):
        self.width = width
        self.height = height
        self.svg = ET.Element("svg", {
            "xmlns": "http://www.w3.org/2000/svg",
            "viewBox": f"0 0 {width} {height}",
            "width": str(width),
            "height": str(height),
            "role": "img",
            "aria-labelledby": "title description",
        })
        el(self.svg, "title", id="title").text = f"{number} {title}"
        el(self.svg, "desc", id="description").text = subtitle

        defs = el(self.svg, "defs")
        # Subtle card drop shadow
        filt = el(defs, "filter", id="shadow", x="-4%", y="-6%", width="108%", height="116%")
        el(filt, "feDropShadow", dx=0, dy=2, stdDeviation=3, flood_color="#0f172a", flood_opacity="0.07")

        # Arrow markers for each semantic edge style
        for name, (color, _dash, _w, marker_id, _pb, _pf) in EDGE_STYLES.items():
            m = el(defs, "marker", id=marker_id, viewBox="0 0 10 8",
                   refX=8.8, refY=4, markerWidth=8.5, markerHeight=7, orient="auto-start-reverse")
            el(m, "path", d="M0 0.5 L9.5 4 L0 7.5 L2.2 4 Z", fill=color)

        # Canvas background + subtle technical dot grid
        pat = el(defs, "pattern", id="dots", width=24, height=24, patternUnits="userSpaceOnUse")
        el(pat, "circle", cx=2, cy=2, r=1, fill="#cbd5e1", opacity="0.45")

        el(self.svg, "rect", width=width, height=height, fill=BG)
        el(self.svg, "rect", width=width, height=height, fill="url(#dots)")

        # Top dark banner
        el(self.svg, "rect", x=0, y=0, width=width, height=96, fill=HEADER_BG)
        el(self.svg, "rect", x=28, y=22, width=48, height=48, rx=10, fill="#2563eb")
        self._text(52, 53, number, 22, "#ffffff", 700, text_anchor="middle", font_family=MONO)
        self._text(92, 44, title, 25, HEADER_FG, 700)
        self._text(92, 72, subtitle, 14.5, HEADER_SUB, 400)

        # Layers in strict painter's order
        self.g_zones = el(self.svg, "g", id="zones")
        self.g_edges = el(self.svg, "g", id="edges")
        self.g_cards = el(self.svg, "g", id="cards")
        self.g_pills = el(self.svg, "g", id="edge-labels")
        self.g_ui = el(self.svg, "g", id="chrome")

        self._draw_legend()

    def _text(self, x: float, y: float, content: str, size: float, color: str,
              weight: int = 400, *, parent: ET.Element | None = None,
              font_family: str = FONT, **attrs: object) -> ET.Element:
        node = self.svg if parent is None else parent
        t = el(node, "text", x=round(x, 1), y=round(y, 1), fill=color,
               font_size=size, font_family=font_family, font_weight=weight, **attrs)
        t.text = content
        return t

    def _draw_legend(self) -> None:
        y = 108
        h = 40
        el(self.g_ui, "rect", x=28, y=y, width=self.width - 56, height=h,
           rx=8, fill=LEGEND_BG, stroke=LEGEND_BORDER, stroke_width=1)

        cx = 44
        cy = y + 20
        self._text(cx, cy + 4.5, "节点:", 12.5, MUTED, 700, parent=self.g_ui)
        cx += 44
        node_items = [
            ("DATA", "数据格式"),
            ("MODULE", "逻辑模块"),
            ("THREAD", "独立线程"),
            ("ASSET", "文件/表/样式"),
            ("OUTPUT", "渲染输出"),
        ]
        for kind, label in node_items:
            accent, bbg, bfg, _bd, _ht = NODE_STYLES[kind]
            el(self.g_ui, "rect", x=cx, y=cy - 9, width=10, height=18, rx=2.5, fill=accent)
            self._text(cx + 15, cy + 4.5, label, 12.5, BODY, 500, parent=self.g_ui)
            cx += 15 + approx_text_width(label, 12.5) + 18

        # Divider
        el(self.g_ui, "line", x1=cx, y1=y + 9, x2=cx, y2=y + h - 9, stroke=LEGEND_BORDER, stroke_width=1.5)
        cx += 18
        self._text(cx, cy + 4.5, "连线:", 12.5, MUTED, 700, parent=self.g_ui)
        cx += 44

        edge_items = [
            ("flow", "数据流 / 调用"),
            ("repr", "跨线程 / 数据表示"),
            ("dep", "代码依赖 / 查表"),
            ("event", "事件回调解耦"),
            ("warn", "现状断点 / 未打通"),
        ]
        for kind, label in edge_items:
            color, dash, w, marker_id, _pb, _pf = EDGE_STYLES[kind]
            el(self.g_ui, "line", x1=cx, y1=cy, x2=cx + 30, y2=cy,
               stroke=color, stroke_width=w, stroke_dasharray=dash,
               marker_end=f"url(#{marker_id})")
            self._text(cx + 38, cy + 4.5, label, 12.5, BODY, 500, parent=self.g_ui)
            cx += 38 + approx_text_width(label, 12.5) + 18

    def zone(self, x: float, y: float, w: float, h: float, title: str,
             style: str = "main", note: str | None = None) -> Box:
        fill, stroke, tbg, tfg = ZONE_STYLES[style]
        el(self.g_zones, "rect", x=x, y=y, width=w, height=h, rx=12,
           fill=fill, stroke=stroke, stroke_width=1.5, stroke_dasharray="7 4")
        tw = max(140, approx_text_width(title, 12.5) + 26)
        el(self.g_zones, "rect", x=x + 14, y=y - 12, width=tw, height=24, rx=6, fill=tbg)
        self._text(x + 27, y + 4.5, title, 12.5, tfg, 700, parent=self.g_zones)
        if note:
            nw = approx_text_width(note, 11.5)
            self._text(x + w - 16 - nw, y + 18, note, 11.5, MUTED, 500, parent=self.g_zones)
        return Box(x, y, w, h)

    def card(self, x: float, y: float, w: float, h: float, kind: str, title: str,
             lines: list[str], source: str, *, badge: str | None = None) -> Box:
        accent, bbg, bfg, border, tint = NODE_STYLES[kind]
        g = el(self.g_cards, "g", filter="url(#shadow)")
        el(g, "rect", x=x, y=y, width=w, height=h, rx=9, fill=CARD_BG, stroke=border, stroke_width=1.4)
        # Subtle header band
        el(g, "path",
           d=f"M{x + 9} {y + 0.7} H{x + w - 9} Q{x + w - 0.7} {y + 0.7} {x + w - 0.7} {y + 9} V{y + 34} H{x + 0.7} V{y + 9} Q{x + 0.7} {y + 0.7} {x + 9} {y + 0.7} Z",
           fill=tint)
        # Left accent strip
        el(g, "rect", x=x + 1, y=y + 8, width=4.5, height=h - 16, rx=2.2, fill=accent)
        # Badge pill in top-right
        tag = badge or kind
        bw = max(46, approx_text_width(tag, 10.5) + 14)
        el(g, "rect", x=x + w - bw - 10, y=y + 8, width=bw, height=19, rx=9.5, fill=bbg)
        self._text(x + w - bw / 2 - 10, y + 21, tag, 10.5, bfg, 700,
                   parent=g, text_anchor="middle", font_family=MONO)
        # Title
        self._text(x + 16, y + 23.5, title, 15.5, INK, 700, parent=g)
        # Separator
        el(g, "line", x1=x + 14, y1=y + 34, x2=x + w - 12, y2=y + 34, stroke="#e2e8f0", stroke_width=1)
        # Body lines
        ly = y + 53
        for line in lines:
            self._text(x + 16, ly, line, 12.8, BODY, 400, parent=g)
            ly += 19
        # Footer source path
        self._text(x + 16, y + h - 11, source, 11.5, MUTED, 500, parent=g, font_family=MONO)
        return Box(x, y, w, h)

    def edge(self, points: list[tuple[float, float]], label: str, *,
             style: str = "flow", lx: float | None = None, ly: float | None = None,
             sublabel: str | None = None, bidirectional: bool = False) -> None:
        color, dash, width, marker_id, pborder, pfg = EDGE_STYLES[style]
        d_parts = [f"M{points[0][0]:.1f} {points[0][1]:.1f}"]
        for px, py in points[1:]:
            d_parts.append(f"L{px:.1f} {py:.1f}")
        attrs: dict[str, object] = {
            "d": " ".join(d_parts),
            "fill": "none",
            "stroke": color,
            "stroke_width": width,
            "stroke_linejoin": "round",
            "stroke_linecap": "round",
            "marker_end": f"url(#{marker_id})",
        }
        if dash:
            attrs["stroke_dasharray"] = dash
        if bidirectional:
            attrs["marker_start"] = f"url(#{marker_id})"
        el(self.g_edges, "path", **attrs)

        if lx is None or ly is None:
            mid = len(points) // 2
            lx = (points[mid - 1][0] + points[mid][0]) / 2
            ly = (points[mid - 1][1] + points[mid][1]) / 2

        w1 = approx_text_width(label, 12)
        w2 = approx_text_width(sublabel, 11) if sublabel else 0
        pw = max(w1, w2) + 18
        ph = 36 if sublabel else 22
        el(self.g_pills, "rect", x=round(lx - pw / 2, 1), y=round(ly - ph / 2, 1),
           width=round(pw, 1), height=ph, rx=6, fill="#ffffff", stroke=pborder, stroke_width=1.2)
        if sublabel:
            self._text(lx, ly - 4, label, 11.8, pfg, 700, parent=self.g_pills, text_anchor="middle")
            self._text(lx, ly + 11.5, sublabel, 10.8, BODY, 400, parent=self.g_pills, text_anchor="middle")
        else:
            self._text(lx, ly + 4.2, label, 11.8, pfg, 600, parent=self.g_pills, text_anchor="middle")

    def footer(self, text: str) -> None:
        y = self.height - 44
        el(self.g_ui, "line", x1=28, y1=y, x2=self.width - 28, y2=y, stroke=CARD_BORDER, stroke_width=1)
        self._text(28, y + 26, text, 13, MUTED, 500, parent=self.g_ui)

    def save(self, filename: str) -> None:
        ET.indent(self.svg)
        (DOCS / filename).write_bytes(ET.tostring(self.svg, encoding="utf-8") + b"\n")


# ----------------------------------------------------------------------------
# 01. Import & Internal Data Representations
# ----------------------------------------------------------------------------

def draw_import() -> None:
    d = Diagram(
        "01",
        "文件导入与内部数据格式转换",
        "将游戏 ZIP / 二进制回放流在 Web Worker 中清洗为可序列化的 SceneFile，再在主线程构建运行期内存索引 ReplayScene。",
        1420,
        1020,
    )

    # Zones
    d.zone(28, 174, 1364, 152, "主线程 · 导入入口 (Main Thread)", "main", "负责文件选择、拖放与后台线程调度")
    d.zone(28, 366, 1364, 240, "Web Worker 后台线程 · 独立分包 (src/import/)", "worker", "不阻塞 UI 渲染；静态单位表仅在此线程加载，不进首屏主包")
    d.zone(28, 646, 1364, 146, "跨线程 / 跨端数据契约层 (Serializable Contract)", "contract", "与上游桌面端 BAX (Rust) 共享同一份 format: 1 结构定义")
    d.zone(28, 832, 1364, 134, "主线程 · 播放期内存结构 (ReplayViewer.load)", "output", "把紧凑 JSON 转化为适合每帧二分查询的内存结构")

    # Zone 1 cards
    c_zip = d.card(
        52, 200, 355, 108, "ASSET", "游戏回放压缩包 (.replay.zip)",
        ["含 manifest.json + 3 份 JSON（模型/元数据/名单）", "+ 1 份类 Protobuf 二进制事件流"],
        "用户选择文件 / 整页拖放 · src/main.ts",
    )
    c_import = d.card(
        560, 200, 395, 108, "MODULE", "导入调度器 importReplay()",
        ["读出 ArrayBuffer 并创建 module Worker", "收到结果或错误后立即 worker.terminate() 释放"],
        "src/import/index.ts · importReplay(file)",
    )
    c_showcase_entry = d.card(
        1030, 200, 338, 108, "MODULE", "展示对局入口 openShowcase()",
        ["页面默认通过 fetch 拉取预导出的公开场次", "跳过解包与 Worker，直接进入 viewer.load()"],
        "src/main.ts · ?showcase=10007718",
    )

    # Zone 2 cards
    c_worker = d.card(
        52, 394, 345, 186, "THREAD", "Worker 入口 & 安全解包",
        ["1. fflate 先只读 ZIP 目录校验体积（防炸弹）", "2. 校验 manifest.json formatVersion === 1", "3. 解压对局模型、元数据、名单与二进制流", "4. 捕获 WireError / MessageError 回传"],
        "src/import/worker.ts · archive.ts",
        badge="WORKER",
    )
    c_build = d.card(
        535, 394, 425, 186, "MODULE", "对局重建引擎 buildScene()",
        ["按实体 netId 顺序扫描流事件，完成五项清洗：", "• 时钟对齐：流毫秒 ↔ 统计 Unix 秒 → 开战后秒数", "• 坐标翻转：Unity (X,Y,Z) → 场景 (X,Y,-Z)", "• 轨迹压缩 compact()：去静止冗余心跳点", "• 搭载反推 carriedIntervals()：推算步兵乘车时段"],
        "src/import/scene.ts · buildScene()",
    )
    c_wire = d.card(
        1055, 394, 313, 86, "MODULE", "二进制线格式解码器",
        ["Fields / Reader / transforms() 解析变长包"],
        "src/import/wire.ts",
    )
    c_tables = d.card(
        1055, 494, 313, 86, "ASSET", "单位、改型、弹药与状态表",
        ["查名称、兵种、剪影、弹速、血量压制上限"],
        "tables.ts · variants.ts · status-limits.json",
    )

    # Zone 3 cards
    c_scenefile = d.card(
        455, 672, 455, 104, "DATA", "SceneFile (format: 1)",
        ["程序的标准化可序列化对局表示（拍平轨迹 [t,x,y,z,...]）", "含 units / missiles / shots / deaths / control / supplies"],
        "src/replay/scene.ts · interface SceneFile",
    )
    c_showcase_json = d.card(
        1030, 672, 338, 104, "ASSET", "展示对局静态 JSON",
        ["预生成并脱敏的 SceneFile 磁盘文本表示", "浏览器反序列化后与 Worker 产出完全同构"],
        "public/showcase/10007718.json",
    )

    # Zone 4 cards
    c_prepare = d.card(
        52, 854, 410, 96, "MODULE", "播放期预处理 prepareScene()",
        ["smoothTrack() 去抖并标记瞬移断点 breaks[]", "轨迹转紧凑 Float32Array；missiles/shots 按时间排序"],
        "src/replay/scene.ts · tracks.ts",
    )
    c_replayscene = d.card(
        565, 854, 405, 96, "DATA", "ReplayScene + ReplayTerrain",
        ["运行期只读内存索引：byId: Map<id, SceneUnit>", "结合地形高度场与地图目标区多边形供逐帧查询"],
        "src/replay/scene.ts · terrain.ts",
    )
    c_maps = d.card(
        1060, 854, 308, 96, "ASSET", "静态地图资源包",
        ["terrain-heights.bin / buildings.glb / roads", "matchZones() 补齐目标区轮廓"],
        "public/maps/<slug>/ · maps.ts",
    )

    # Edges — every arrow clearly routed in gutters with explicit relationship stereotypes
    d.edge(
        [(c_zip.right, c_zip.cy), (c_import.x, c_import.cy)],
        "«输入文件»", sublabel="file.arrayBuffer()", style="flow",
        lx=(c_zip.right + c_import.x) / 2, ly=c_zip.cy,
    )
    d.edge(
        [(c_import.cx, c_import.bottom), (c_import.cx, 344), (c_worker.cx, 344), (c_worker.cx, c_worker.y)],
        "«辅助线程 · 零拷贝移交»", sublabel="postMessage(buffer, [buffer])", style="repr",
        lx=490, ly=344,
    )
    d.edge(
        [(c_worker.right, c_worker.cy), (c_build.x, c_build.cy)],
        "«解包输出»", sublabel="3 JSON + 流", style="flow",
        lx=(c_worker.right + c_build.x) / 2, ly=c_worker.cy,
    )
    d.edge(
        [(c_wire.x, c_wire.cy), (c_build.right, c_wire.cy)],
        "«代码依赖»", sublabel="字节流解码", style="dep",
        lx=(c_build.right + c_wire.x) / 2, ly=c_wire.cy,
    )
    d.edge(
        [(c_tables.x, c_tables.cy), (c_build.right, c_tables.cy)],
        "«查表依赖»", sublabel="补全元数据", style="dep",
        lx=(c_build.right + c_tables.x) / 2, ly=c_tables.cy,
    )
    d.edge(
        [(c_build.cx, c_build.bottom), (c_build.cx, c_scenefile.y)],
        "«产出内部格式 · 回传主线程»", sublabel="postMessage({ scene })", style="repr",
        lx=c_build.cx, ly=(c_build.bottom + c_scenefile.y) / 2,
    )
    d.edge(
        [(c_showcase_entry.cx, c_showcase_entry.bottom), (c_showcase_entry.cx, 344), (1380, 344), (1380, 724), (c_showcase_json.right, 724)],
        "«HTTP 获取»", style="dep", lx=1315, ly=344,
    )
    d.edge(
        [(c_showcase_json.x, c_showcase_json.cy), (c_scenefile.right, c_scenefile.cy)],
        "«JSON 表示»", sublabel="反序列化同构", style="repr",
        lx=(c_scenefile.right + c_showcase_json.x) / 2, ly=c_scenefile.cy,
    )
    d.edge(
        [(c_scenefile.x + 120, c_scenefile.bottom), (c_scenefile.x + 120, 804), (c_prepare.cx, 804), (c_prepare.cx, c_prepare.y)],
        "«载入转换» ReplayViewer.load(scene)", style="flow",
        lx=475, ly=804,
    )
    d.edge(
        [(c_prepare.right, c_prepare.cy), (c_replayscene.x, c_replayscene.cy)],
        "«内存索引表示»", style="repr",
        lx=(c_prepare.right + c_replayscene.x) / 2, ly=c_prepare.cy,
    )
    d.edge(
        [(c_maps.x, c_maps.cy), (c_replayscene.right, c_replayscene.cy)],
        "«并行加载»", sublabel="高度+目标区", style="dep",
        lx=(c_replayscene.right + c_maps.x) / 2, ly=c_maps.cy,
    )

    d.footer("架构要点：SceneFile 负责“解耦导入与播放 / 跨端序列化”，ReplayScene 负责“运行时零 GC 高频二分查询”；Worker 保证大文件解析不卡界面且单位表不污染首屏包。")
    d.save("replay-architecture.svg")


# ----------------------------------------------------------------------------
# 02. Normal Playback & Arbitrary Seek
# ----------------------------------------------------------------------------

def draw_playback() -> None:
    d = Diagram(
        "02",
        "正常播放与任意时刻跳转的统一原理",
        "播放与跳转只修改标量时间 t；渲染管线按 t 无状态查询轨迹与事件，不依赖上一帧历史，实现瞬间跳转、倒放与逐帧导出。",
        1420,
        980,
    )

    d.zone(28, 174, 1364, 150, "时钟驱动层 · 两条入口收敛到同一标量 t", "main", "ReplayStage 按需渲染：静止时 0 帧绘制，仅在 invalidate() 后绘制")
    d.zone(28, 366, 1364, 314, "无状态时间取样引擎 · drawAt(t) → MatchPlayback.draw(t)", "contract", "所有对象状态均为 f(t) 纯函数计算，与到达 t 的路径无关")
    d.zone(28, 720, 1364, 206, "帧级批处理提交与渲染输出 (Three.js + Web Audio)", "output", "每帧 begin() → add…() → end() 合并提交 GPU 缓冲区")

    # Zone 1
    c_play = d.card(
        52, 200, 380, 106, "MODULE", "正常播放 · rAF 连续帧循环",
        ["setPlaying(true) 开启 stage.setAnimating(true)", "每帧按真实帧间隔推进：t += Δt × speed"],
        "stage.ts · viewer.ts · frame(now)",
    )
    c_time = d.card(
        545, 200, 325, 106, "DATA", "核心时钟状态 t",
        ["当前对局秒数：t ∈ [0, scene.duration]", "伴随状态：playing / speed / lastTick"],
        "ReplayViewer.t · src/replay/viewer.ts",
    )
    c_seek = d.card(
        985, 200, 383, 106, "MODULE", "任意时刻跳转 · seek(seconds)",
        ["拖动时间轴滑块 / ← → 键 (±5s) / 点击击毁条", "立即 audio.stop()，钳位写入 t 并调用 invalidate()"],
        "viewer.ts · ReplayViewer.seek()",
    )

    # Zone 2
    c_scene = d.card(
        52, 396, 330, 118, "DATA", "只读时序库 ReplayScene",
        ["单位轨迹 Float32Array + 瞬移断点 breaks", "按时间有序的 status / radar / shots / deaths", "目标区易手序列 control[] 与补给记录"],
        "src/replay/scene.ts",
    )
    c_match = d.card(
        470, 396, 480, 118, "MODULE", "帧状态装配器 MatchPlayback.draw(t)",
        ["遍历单位与事件，结合当前相机像素尺度 worldPerPixel", "把 t 时刻可见的单位、尾迹、弹道、特效、归属写入各图层", "同时供实时播放与视频导出 captureVideo() 共用"],
        "src/replay/playback.ts · draw()",
    )
    c_terrain = d.card(
        1038, 396, 330, 118, "MODULE", "地形与建筑查询 ReplayTerrain",
        ["height(x, z) 双线性采样地表高程（贴地）", "sampleBuildings(t) 摧毁变暗 / buildingAt() 驻守", "cover.forest(x, z) 判定林地隐蔽与闪烁"],
        "src/replay/terrain.ts",
    )

    # 3 Sampling algorithm cards inside Zone 2 bottom row
    c_alg1 = d.card(
        52, 558, 408, 104, "MODULE", "① 连续量插值（位置 / 朝向）",
        ["upper() 二分找相邻采样做线性插值 sampleTrack()", "heading() 回看位移算朝向；遇到 breaks[] 截断尾迹"],
        "scene.ts · sampleTrack() / lastBreak()",
        badge="O(log N)",
    )
    c_alg2 = d.card(
        506, 558, 408, 104, "MODULE", "② 离散状态快照（血量 / 雷达 / 归属）",
        ["unitPhase(u, t) 判未出生 / 存活 / 乘车 / 残骸 / 离场", "latestSample() 二分取 ≤ t 的最近一条实录值"],
        "unit-status.ts · scene.ts · playback.ts",
        badge="O(log N)",
    )
    c_alg3 = d.card(
        960, 558, 408, 104, "MODULE", "③ 瞬时事件时间窗（开火 / 击毁波纹）",
        ["lowerBound(list, t - WINDOW) 仅扫描最近数秒", "shotFlight() 按初速缓存推算弹道，避免全表遍历"],
        "playback.ts · drawShots() / drawMissiles()",
        badge="O(log N + k)",
    )

    # Zone 3
    c_layers = d.card(
        52, 756, 446, 146, "MODULE", "三维批处理图层 (begin → add… → end)",
        ["• UnitLayer：按兵种分组 InstancedMesh，批量上传矩阵", "• TrailLayer：近期轨迹带 · ProjectileLayer：导弹/炮弹", "• EffectLayer：开火闪光/落点/击毁波纹", "• ObjectiveLayer：目标区边界 · SupplyLayer：补给堆"],
        "unit-layer.ts · trails.ts · projectiles.ts · effects.ts",
    )
    c_webgl = d.card(
        618, 756, 362, 146, "OUTPUT", "WebGL 帧渲染 ReplayStage",
        ["按需执行 renderer.render(scene, camera)", "（开启景深时走 TiltShift 后处理管线）", "渲染后回调 afterFrame() 同步进度条与侧栏"],
        "src/replay/stage.ts · three.js",
    )
    c_audio = d.card(
        1060, 756, 308, 146, "MODULE", "空间音效步进 ReplayAudio",
        ["仅正常播放且帧间隔 < 900ms 时触发", "扫描 [from, t] 区间开火/爆炸事件", "seek() 或暂停时立即 stop() 防爆音"],
        "sound.ts · sound-events.ts",
    )

    # Edges
    d.edge(
        [(c_play.right, c_play.cy), (c_time.x, c_time.cy)],
        "«增量推进»", sublabel="+ Δt × speed", style="flow",
        lx=(c_play.right + c_time.x) / 2, ly=c_play.cy,
    )
    d.edge(
        [(c_seek.x, c_seek.cy), (c_time.right, c_time.cy)],
        "«直接覆写»", sublabel="t = target", style="flow",
        lx=(c_time.right + c_seek.x) / 2, ly=c_seek.cy,
    )
    d.edge(
        [(c_time.cx, c_time.bottom), (c_time.cx, c_match.y)],
        "«驱动每帧取样» drawAt(t)", style="flow",
        lx=c_time.cx, ly=(c_time.bottom + c_match.y) / 2,
    )
    d.edge(
        [(c_scene.right, c_scene.cy), (c_match.x, c_match.cy)],
        "«只读数据»", style="dep",
        lx=(c_scene.right + c_match.x) / 2, ly=c_scene.cy,
    )
    d.edge(
        [(c_terrain.x, c_terrain.cy), (c_match.right, c_terrain.cy)],
        "«高度/驻守»", style="dep",
        lx=(c_match.right + c_terrain.x) / 2, ly=c_terrain.cy,
    )

    # Match -> 3 algorithm cards (clean orthogonal bus at y=534)
    d.edge(
        [(c_match.cx - 120, c_match.bottom), (c_match.cx - 120, 536), (c_alg1.cx, 536), (c_alg1.cx, c_alg1.y)],
        "«调用取样规则»", style="dep", lx=370, ly=536,
    )
    d.edge(
        [(c_match.cx, c_match.bottom), (c_match.cx, c_alg2.y)],
        "«调用»", style="dep", lx=c_match.cx, ly=536,
    )
    d.edge(
        [(c_match.cx + 120, c_match.bottom), (c_match.cx + 120, 536), (c_alg3.cx, 536), (c_alg3.cx, c_alg3.y)],
        "«调用窗扫描»", style="dep", lx=1020, ly=536,
    )

    # Zone 2 -> Zone 3
    d.edge(
        [(c_alg1.cx, c_alg1.bottom), (c_alg1.cx, 694), (c_layers.cx, 694), (c_layers.cx, c_layers.y)],
        "«写入本帧实例数据» units/trails/effects.add()", style="flow",
        lx=555, ly=694,
    )
    d.edge(
        [(c_layers.right, c_layers.cy), (c_webgl.x, c_webgl.cy)],
        "«GPU 绘制»", sublabel="InstancedMesh", style="flow",
        lx=(c_layers.right + c_webgl.x) / 2, ly=c_layers.cy,
    )
    # Normal playback -> audio (right gutter bypass)
    d.edge(
        [(c_play.cx, c_play.bottom), (c_play.cx, 344), (1380, 344), (1380, 700), (c_audio.cx, 700), (c_audio.cx, c_audio.y)],
        "«仅正常播放触发» audio.tick(from, t)", style="event",
        lx=1160, ly=700,
    )

    d.footer("架构要点：因为没有任何“累加状态”（例如位移积分或粒子寿命步进），拖动时间轴到任意一秒只需一次 O(log N) 二分查询即可精确还原整场战场。")
    d.save("playback-architecture.svg")


# ----------------------------------------------------------------------------
# 03. Interaction & 3-Layer Visualization
# ----------------------------------------------------------------------------

def draw_interaction() -> None:
    d = Diagram(
        "03",
        "用户交互与三层可视化渲染架构",
        "镜头与时间正交；点选通过本帧锚点 2D 投影比距实现；视觉输出按刷新频率拆分为 WebGL、Canvas 2D 与 DOM，查看器通过回调与页面外壳解耦。",
        1420,
        960,
    )

    d.zone(28, 174, 1364, 152, "用户输入与交互解算层 (DOM Events → 逻辑意图)", "main", "区分手势拖动与点击；暂停时仍可自由操作镜头与点选单位")
    d.zone(28, 366, 1364, 168, "查看器状态中枢 (src/replay/ · 可独立嵌入桌面端 BAX)", "contract", "对外部网页零依赖，统一维护时间、相机、选择与跟随态")
    d.zone(28, 578, 976, 324, "查看器内部三层叠加渲染 (.rv 容器内，按重绘频率分层)", "output", "WebGL 画 3D 实体 · Canvas 2D 画高频叠层 · DOM 画静态控件")
    d.zone(1026, 578, 366, 324, "外部页面外壳 (本站维护)", "site", "通过 onChange 回调拉取数据")

    # Zone 1
    c_ctrl = d.card(
        52, 200, 395, 108, "MODULE", "镜头手势控制器 attachStageControls()",
        ["鼠标左键旋转、中/右键平移、滚轮缩放、触屏单双指手势", "通过 groundAt() 锁定落地点实现“指哪拖哪 / 指哪缩哪”"],
        "src/replay/stage-controls.ts",
    )
    c_pick = d.card(
        525, 200, 415, 108, "MODULE", "屏幕空间点选 pickEntity()",
        ["优先查单位标签命中 → 再查 UnitLayer.pick() → 最后查补给堆", "把候选世界坐标投影到屏幕像素比距离（比 3D 射线宽容且快）"],
        "viewer.ts · unit-layer.ts · supplies.ts",
    )
    c_keys = d.card(
        1010, 200, 358, 108, "MODULE", "播放控件与键盘快捷键",
        ["底部时间轴、倍速下拉、图层开关复选框", "Space 播放暂停 · ← → 跳转 · F1 隐/显 UI"],
        "src/replay/viewer.ts · .rv-transport",
    )

    # Zone 2
    c_stage = d.card(
        52, 394, 490, 122, "MODULE", "相机与舞台中枢 ReplayStage",
        ["维护与时间 t 正交的镜头：focus / yaw / tilt / span / projection", "空间换算：toScreen(vec3) 投影 2D、groundAt(x,y) 反求地面", "按需调度 requestAnimationFrame 与 ResizeObserver"],
        "src/replay/stage.ts",
    )
    c_viewer = d.card(
        686, 394, 682, 122, "MODULE", "回放查看器核心 ReplayViewer",
        ["持有对局时钟 t、选中单位 selected、悬停 hovered、图层开关 layers", "聚焦跟随状态 follow：每帧 centerOnUnit() 让 stage.focus 平滑追随锚点", "暴露公开接口：load() / seek() / select() / setTheme() / unitCard(id)"],
        "src/replay/viewer.ts",
    )

    # Zone 3 — Left (3 visual layers inside .rv)
    c_webgl = d.card(
        52, 616, 290, 264, "OUTPUT", "底层 · WebGL 3D 画布",
        ["Three.js WebGLRenderer", "全息扫描线着色器模型", "地形/道路/建筑/林冠视差", "InstancedMesh 批处理绘制", "（千级单位仅 ~30 draw call）", "", "每帧同步记录 drawn[] 锚点表", "供下一帧鼠标点选与跟随使用"],
        "stage.ts · unit-layer.ts",
        badge="LAYER 1 · GPU",
    )
    c_c2d = d.card(
        372, 616, 290, 264, "OUTPUT", "中层 · Canvas 2D 叠层",
        ["覆盖在 3D 画布之上的透明画布", "", "• UnitLabels：游戏单位头顶牌", "  自动避让固定读数与重叠检测", "• KillFeed：右下角击毁报幕", "  含剪影图标与分值淡入淡出", "", "避免每帧改大量 DOM 引发重排"],
        "unit-labels.ts · kill-feed.ts",
        badge="LAYER 2 · 2D",
    )
    c_dom = d.card(
        692, 616, 290, 264, "OUTPUT", "顶层 · 查看器 DOM",
        ["挂载于 .rv 节点，低频更新", "", "• 左上角地图标题 / 雷达状态", "• 底部图例 / 跟随条 / 时间轴", "• 目标区名称：每帧由 toScreen()", "  计算像素并用 CSS transform 定位", "• 悬停单位提示框 .rv-unit-label"],
        "viewer.ts · viewer.css",
        badge="LAYER 3 · DOM",
    )

    # Zone 3 — Right (App Shell)
    c_shell = d.card(
        1048, 616, 322, 264, "MODULE", "页面外壳 main.ts + 侧栏",
        ["• 顶栏：主题选择、语言、图鉴/地图", "• 右侧栏：文件导入、对局元信息", "• 选中单位详情卡 sync()：", "  调用 viewer.unitCard(selected)", "  展示血量/压制/4项部件损伤", "• 图例配色编辑器 popover 弹窗", "", "完全独立于 .rv 渲染器内部实现"],
        "index.html · src/main.ts · style.css",
        badge="APP SHELL",
    )

    # Edges
    d.edge(
        [(c_ctrl.cx, c_ctrl.bottom), (c_ctrl.cx, c_stage.y)],
        "«更新相机参数 · 不改 t»", style="flow",
        lx=c_ctrl.cx, ly=334,
    )
    d.edge(
        [(c_pick.cx, c_pick.bottom), (c_pick.cx, 344), (c_viewer.x + 130, 344), (c_viewer.x + 130, c_viewer.y)],
        "«返回命中实体 ID»", sublabel="select(id) / hovered", style="flow",
        lx=750, ly=344,
    )
    d.edge(
        [(c_keys.cx, c_keys.bottom), (c_keys.cx, c_viewer.y)],
        "«控制播放 / 图层»", style="flow",
        lx=c_keys.cx, ly=(c_keys.bottom + c_viewer.y) / 2,
    )
    d.edge(
        [(c_viewer.x, c_viewer.cy), (c_stage.right, c_stage.cy)],
        "«镜头联动»", sublabel="跟随焦点 / 请求帧", style="flow",
        lx=(c_stage.right + c_viewer.x) / 2, ly=c_viewer.cy,
        bidirectional=True,
    )

    # Feedback loop: UnitLayer drawn anchors -> pickEntity (left margin)
    d.edge(
        [(c_webgl.x, c_webgl.cy + 30), (14, c_webgl.cy + 30), (14, 159), (732, 159), (732, c_pick.y)],
        "«提供本帧 3D 锚点表 drawn[]»", style="dep",
        lx=510, ly=159,
    )

    # Hub -> 3 layers + Shell (routed cleanly in y=554 gutter)
    d.edge(
        [(c_stage.cx - 80, c_stage.bottom), (c_stage.cx - 80, c_webgl.y)],
        "«WebGL 出图»", style="flow",
        lx=c_stage.cx - 80, ly=554,
    )
    d.edge(
        [(c_stage.cx + 180, c_stage.bottom), (c_stage.cx + 180, 554), (c_c2d.cx, 554), (c_c2d.cx, c_c2d.y)],
        "«按 t 与投影绘制 2D»", style="flow",
        lx=510, ly=554,
    )
    d.edge(
        [(c_viewer.x + 157, c_viewer.bottom), (c_viewer.x + 157, c_dom.y)],
        "«更新 DOM & 投影定位»", style="flow",
        lx=c_viewer.x + 157, ly=554,
    )
    d.edge(
        [(c_viewer.x + 528, c_viewer.bottom), (c_viewer.x + 528, c_shell.y)],
        "«事件回调解耦 (onChange)»", sublabel="外壳反调 unitCard(id)", style="event",
        lx=c_viewer.x + 545, ly=544,
    )

    d.footer("架构要点：查看器用“三层渲染”平衡性能与可访问性；点选直接复用本帧已算好的单位坐标投影，省去维护 3D 碰撞体；通过 onChange 保持核心组件可复用。")
    d.save("interaction-architecture.svg")


# ----------------------------------------------------------------------------
# 04. Theme Switching, Overrides & Dual Styling Channels
# ----------------------------------------------------------------------------

def draw_theme() -> None:
    d = Diagram(
        "04",
        "主题切换、配色覆盖与双通道样式现状",
        "现状分裂为两条通道：3D 画面走 TypeScript 显式传参（随主题切换），而网页与查看器控件走独立 CSS 变量（大多写死未联动）。",
        1420,
        1032,
    )

    # Top zones explicitly showing upstream sync boundary!
    d.zone(28, 174, 386, 152, "上游 BAX 同步覆盖区 (sync 时覆写)", "upstream", "theme.ts 不在合并清单")
    d.zone(472, 174, 920, 152, "本站维护区 · 主题选择与持久化 (不受上游同步覆盖)", "site", "未来站点级主题抽象与 UI 皮肤注册的落点")

    # Middle dual channels
    d.zone(28, 370, 760, 344, "通道 A · TypeScript 显式数据驱动 (切换主题实时生效)", "contract", "Three.js 不读 CSS，必须由 JS/TS 写入材质与 Shader")
    d.zone(816, 370, 576, 344, "通道 B · CSS 自定义属性体系 (现状与主题割裂)", "broken", "控件样式写死在两份隔离的样式表中")

    # Bottom visual outcome
    d.zone(28, 768, 1364, 206, "最终视觉呈现对照（切换「简报台 / 热成像」时可观察到的真实结果）", "output", "绿色 = 完全联动 · 蓝色 = 局部联动 · 红色 = 保持原色")

    # Top cards
    c_themes = d.card(
        46, 200, 350, 108, "DATA", "内置 3D 主题 ReplayTheme",
        ["briefingTheme（简报台）/ thermalTheme（热成像）", "仅含 3D 参数：底色、地形/建筑、光照、单位与射弹色"],
        "src/replay/theme.ts · replayThemes[]",
        badge="UPSTREAM",
    )
    c_select = d.card(
        498, 200, 396, 108, "MODULE", "顶栏主题选择器 #theme",
        ["启动按 ID 恢复；从 replayThemes 自动生成选项", "onchange 触发 useColors(theme) 与 gallery.setTheme()"],
        "src/main.ts · #theme",
    )
    c_storage = d.card(
        992, 200, 376, 108, "ASSET", "浏览器本地持久化 localStorage",
        ["• ba-replay.theme → 保存当前主题 ID", "• ba-briefing.colors.<主题>.<对局> → 手动改色"],
        "Window.localStorage",
    )

    # Middle Left — Channel A
    c_legend = d.card(
        50, 404, 312, 132, "MODULE", "配色合并器 useColors()",
        ["以 ReplayTheme + teamPalette() 为底", "按主题 ID 与对局号读取手动覆盖", "叠加玩家/射弹/目标区色后下发"],
        "src/legend-editor.ts · player-palette.ts",
    )
    c_apply = d.card(
        468, 404, 298, 132, "MODULE", "渲染器分发 applyTheme()",
        ["向 stage/units/projectiles/effects/", "zones/terrain/trailMap 调 setTheme()", "写 hud.ground、图例色点与 --rv-bg"],
        "src/replay/viewer.ts · setTheme()",
    )
    c_others = d.card(
        50, 578, 586, 114, "MODULE", "其他 3D 消费方（改主题结构时需同步检查）",
        ["• 单位图鉴 (unit-gallery.ts)：随切换调 setTheme()，并写 3 个 --ug-* 变量", "• 地图预览 (map-preview.ts)：打开弹窗时读取当前 ReplayTheme 初始化舞台", "• WebMCP 制作 (production/studio.ts)：按配方 themeId 校验并恢复主题"],
        "unit-gallery.ts · map-preview.ts · production/studio.ts",
    )

    # Middle Right — Channel B (CSS)
    c_style = d.card(
        840, 404, 528, 124, "ASSET", "页面外壳样式表 src/style.css",
        ["在 :root 定义全页变量：--bg / --surface / --fg / --accent 等", "目前全部写死为暗蓝灰默认值，切换主题时从未被 JS 覆写"],
        "src/style.css · :root { ... }",
        badge="CSS · SHELL",
    )
    c_rvcss = d.card(
        840, 566, 528, 126, "ASSET", "查看器隔离样式表 src/replay/viewer.css",
        ["在 .rv 节点重定义独立命名空间 --rv-*，阻断外部 :root 继承（嵌入隔离）", "且多处浮层/下拉框直接硬编码色值（如 rgb(13 19 27 / 0.9)、#1d232c）"],
        "src/replay/viewer.css · .rv { --rv-*: ... }",
        badge="CSS · ISOLATED",
    )

    # Bottom — Outcomes
    c_out3d = d.card(
        50, 802, 420, 150, "OUTPUT", "WebGL 三维画面 & 视频导出",
        ["地形高低色、等高线、网格、建筑、光照方向", "单位全息模型、轨迹、射弹与目标区边界", "视频导出 captureVideo() 复用当前主题重绘", "状态：切换主题时【完全联动】"],
        "three.js · captureVideo()",
        badge="SYNCED",
    )
    c_outpart = d.card(
        500, 802, 400, 150, "DATA", "查看器底色、图例与图鉴背景",
        ["• .rv-scene 背景：viewer.ts 写入 --rv-bg", "• 底部图例色点：buildLegend() 重建内联色", "• 单位图鉴底板：写入 3 个 --ug-* 变量", "状态：仅少数属性【局部联动】"],
        "viewer.ts#L649 · unit-gallery.ts#L200",
        badge="PARTIAL",
    )
    c_outui = d.card(
        930, 802, 440, 150, "ASSET", "顶栏、右侧栏与查看器多数控件",
        ["顶栏底色与强调色、右侧栏卡片/边框/文字", "时间轴底栏、右上角选项菜单、相机按钮、悬停框", "原因：读静态 :root / --rv-* 与硬编码颜色", "状态：切换主题时【保持原色不动】"],
        "style.css · viewer.css",
        badge="STATIC",
    )

    # Edges
    d.edge(
        [(c_themes.right, c_themes.cy), (c_select.x, c_select.cy)],
        "«提供选项»", style="dep",
        lx=(c_themes.right + c_select.x) / 2, ly=c_themes.cy,
    )
    d.edge(
        [(c_select.right, c_select.cy), (c_storage.x, c_storage.cy)],
        "«读写 ID»", style="dep",
        lx=(c_select.right + c_storage.x) / 2, ly=c_select.cy,
        bidirectional=True,
    )
    # Selector -> Legend Editor
    d.edge(
        [(c_select.x + 80, c_select.bottom), (c_select.x + 80, 344), (c_legend.cx - 40, 344), (c_legend.cx - 40, c_legend.y)],
        "«传入基础主题»", style="flow",
        lx=360, ly=344,
    )
    # Storage -> Legend Editor (manual color overrides)
    d.edge(
        [(c_storage.x + 60, c_storage.bottom), (c_storage.x + 60, 344), (c_legend.cx + 95, 344), (c_legend.cx + 95, c_legend.y)],
        "«读取手动改色»", style="dep",
        lx=745, ly=344,
    )
    # Selector -> Others (down the gutter between c_legend and c_apply at x=415)
    d.edge(
        [(c_select.cx, c_select.bottom), (c_select.cx, 356), (415, 356), (415, c_others.y)],
        "«透传主题»", style="flow",
        lx=415, ly=556,
    )
    # Legend -> Apply
    d.edge(
        [(c_legend.right, c_legend.cy), (c_apply.x, c_apply.cy)],
        "«合并覆盖»", style="flow",
        lx=(c_legend.right + c_apply.x) / 2, ly=c_legend.cy,
    )

    # Broken link: Selector -> CSS stylesheets!
    d.edge(
        [(c_select.right - 30, c_select.bottom), (c_select.right - 30, 344), (1104, 344), (1104, c_style.y)],
        "«现状断点 · 未驱动 CSS 变量»", style="warn",
        lx=1104, ly=344,
    )

    # Apply -> 3D output (clean right-of-others corridor x=675, zero crossing)
    d.edge(
        [(675, c_apply.bottom), (675, 736), (c_out3d.cx, 736), (c_out3d.cx, c_out3d.y)],
        "«显式 JS API 注入» uniforms", style="repr",
        lx=370, ly=736,
    )
    # Apply -> Partial output (--rv-bg) at x=730
    d.edge(
        [(730, c_apply.bottom), (730, 736), (c_outpart.cx, 736), (c_outpart.cx, c_outpart.y)],
        "«仅写 --rv-bg + 图例»", style="flow",
        lx=710, ly=736,
    )
    # CSS -> Static UI output
    d.edge(
        [(c_style.right, c_style.cy), (1388, c_style.cy), (1388, 736), (c_outui.cx + 90, 736), (c_outui.cx + 90, c_outui.y)],
        "«:root 继承»", style="dep",
        lx=1310, ly=736,
    )
    d.edge(
        [(c_rvcss.cx, c_rvcss.bottom), (c_rvcss.cx, c_outui.y)],
        "«.rv 独立变量 + 硬编码»", style="warn",
        lx=c_rvcss.cx, ly=(c_rvcss.bottom + c_outui.y) / 2,
    )

    d.footer("改造启示：不要直接改 src/replay/theme.ts（会被上游覆盖）；应在站点维护区建立“站点主题注册表（组合 ReplayTheme + UI CSS Tokens）”，并把 viewer.css 硬编码收拢到 --rv-*。")
    d.save("theme-architecture.svg")


if __name__ == "__main__":
    draw_import()
    draw_playback()
    draw_interaction()
    draw_theme()
    print("Generated 4 architecture SVGs in docs/.")
