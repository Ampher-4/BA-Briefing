import { label, onLocaleChange, t } from "./i18n";
import { bindAttribute, bindText } from "./i18n/dom";
import { teamPalette } from "./replay/player-palette";
import { projectileModelKinds, unitModel } from "./replay/models";
import type { ReplayTheme, ReplayViewer } from "./replay";

const owners = ["neutral", "alpha", "bravo"] as const;
const ownerNames = { neutral: "中立", alpha: "Alpha", bravo: "Bravo" };

/** 网页专用。编辑器挂在图例外，查看器重绘色点时保持打开状态与键盘焦点。 */
export function mountLegendEditor(viewer: ReplayViewer, initial: ReplayTheme, onChange: () => void, slot?: HTMLElement) {
  const legend = viewer.root.querySelector<HTMLElement>(".rv-legend")!;
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "legend-trigger";
  bindAttribute(trigger, "title", () => t("编辑回放配色"));
  bindAttribute(trigger, "aria-label", () => t("编辑回放配色"));
  bindAttribute(legend, "data-edit", () => t("编辑"));
  trigger.setAttribute("aria-haspopup", "dialog");
  if (slot) {
    slot.replaceChildren(trigger);
    trigger.append(legend);
  } else {
    legend.replaceWith(trigger);
    trigger.append(legend);
  }

  const panel = document.createElement("section");
  panel.className = "legend-editor";
  panel.id = "legend-editor";
  panel.popover = "auto";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "legend-heading");
  trigger.popoverTargetElement = panel;
  const header = document.createElement("header");
  const title = document.createElement("strong");
  title.id = "legend-heading";
  bindText(title, () => t("回放配色"));
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "×";
  bindAttribute(close, "aria-label", () => t("关闭配色"));
  close.onclick = () => { panel.hidePopover(); trigger.focus(); };
  header.append(title, close);
  const groups = document.createElement("div");
  const reset = document.createElement("button");
  reset.type = "button";
  bindText(reset, () => t("恢复默认配色"));
  panel.append(header, groups, reset);
  viewer.root.append(panel);

  let base = initial;
  let key = "";
  let edits = new Map<string, string>();
  function save() {
    try {
      if (edits.size) localStorage.setItem(key, JSON.stringify(Object.fromEntries(edits)));
      else localStorage.removeItem(key);
    } catch { /* 本次会话内继续使用。 */ }
  }

  function apply() {
    const theme = { ...base, projectile: { ...base.projectile }, objective: { ...base.objective } };
    const defaults = teamPalette(base);
    const teams = { ...defaults.teams };
    for (const kind of projectileModelKinds) theme.projectile[kind] = edits.get("shot." + kind) ?? base.projectile[kind];
    for (const owner of owners) {
      const fallback = owner === "neutral" ? base.objective.neutral : defaults.teams[owner];
      theme.objective[owner] = edits.get("zone." + owner) ?? fallback;
      if (owner !== "neutral") teams[owner] = theme.objective[owner];
    }
    viewer.setTheme(theme, { teams, stylesFor(players) {
      const styles = defaults.stylesFor(players);
      for (const [id, style] of styles) style.color = edits.get("player." + id) ?? style.color;
      return styles;
    } });
    reset.disabled = !edits.size;
    onChange();
  }

  function group(name: string, entries: { id: string; label: string; color: string }[]) {
    const field = document.createElement("fieldset");
    const heading = document.createElement("legend");
    heading.textContent = name;
    field.append(heading);
    for (const { id, label, color } of entries) {
      const row = document.createElement("label");
      const input = document.createElement("input");
      input.type = "color";
      input.value = edits.get(id) ?? color;
      input.setAttribute("aria-label", name + " · " + label);
      input.onchange = () => {
        if (input.value === color.toLowerCase()) edits.delete(id);
        else edits.set(id, input.value);
        save();
        apply();
      };
      row.title = label;
      const caption = document.createElement("span");
      caption.textContent = label;
      row.append(input, caption);
      field.append(row);
    }
    groups.append(field);
  }

  function render() {
    groups.replaceChildren();
    const players = viewer.scene?.players ?? [];
    const defaults = teamPalette(base);
    const styles = defaults.stylesFor(players);
    for (const team of ["alpha", "bravo"] as const) {
      group(ownerNames[team], [...styles].filter(([, s]) => s.label === ownerNames[team])
        .map(([id, s]) => ({ id: "player." + id, label: viewer.playerName(id), color: s.color })));
    }
    group(t("射弹"), projectileModelKinds.map(k => ({ id: "shot." + k, label: label(unitModel(k).spec.label), color: base.projectile[k] })));
    group(t("目标区"), owners.map(k => ({ id: "zone." + k, label: label(ownerNames[k]), color: k === "neutral" ? base.objective.neutral : defaults.teams[k] })));
    reset.disabled = !edits.size;
  }

  function position() {
    if (!panel.matches(":popover-open")) return;
    const anchor = trigger.getBoundingClientRect();
    const dockRight = trigger.closest<HTMLElement>("#left-dock")?.getBoundingClientRect().right ?? anchor.right;
    const rightEdge = Math.max(anchor.right, dockRight);
    const w = panel.offsetWidth;
    const h = panel.offsetHeight;
    const fitsRight = rightEdge + w + 20 <= innerWidth;
    const left = fitsRight ? rightEdge + 12 : Math.max(8, Math.min(innerWidth - w - 8, anchor.left));
    const top = fitsRight
      ? Math.max(66, Math.min(innerHeight - h - 74, anchor.top - 16))
      : Math.max(8, Math.min(innerHeight - h - 8, anchor.top - h - 6));
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
  }
  panel.addEventListener("beforetoggle", event => {
    if ((event as ToggleEvent).newState === "open") { render(); requestAnimationFrame(position); }
  });
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, true);
  onLocaleChange(() => { if (panel.matches(":popover-open")) { render(); position(); } });
  reset.onclick = () => { edits.clear(); save(); apply(); render(); };
  return function useColors(theme: ReplayTheme) {
    base = theme;
    key = `ba-briefing.colors.${theme.id}.${viewer.scene?.match ?? 0}`;
    edits = new Map();
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? "{}");
      for (const [id, color] of Object.entries(stored)) {
        if (typeof color === "string" && /^#[a-f0-9]{6}$/i.test(color)) edits.set(id, color);
      }
    } catch { /* 使用当前主题的默认色。 */ }
    apply();
    if (panel.matches(":popover-open")) { render(); position(); }
  };
}
