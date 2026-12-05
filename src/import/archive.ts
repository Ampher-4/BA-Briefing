// 读取游戏的回放压缩包（fight_<比赛编号>.replay.zip）：按 manifest.json 找到对局模型、元数据、名单和数据流，整理成场景。
// 全部在浏览器里完成，文件不离开本机。

import { unzipSync } from "fflate";

import type { SceneFile } from "../replay";
import { buildScene, type ReplayMetadata, type ReplayModel, type ReplayRoster } from "./scene";
import { WireError } from "./wire";

interface Manifest { formatVersion: number; replayModelPath: string; metadataPath: string; playersPath: string; streamPath: string }

/** 回放文件的上限，与 BAX 下载和导入回放时相同。 */
export const MAX_ARCHIVE_BYTES = 256 * 1024 * 1024;

/** 压缩包里每个文件解压后的上限，与 BAX 读取回放时相同。 */
const LIMITS = { manifest: 256 * 1024, model: 64 * 1024 * 1024, small: 1024 * 1024 };

export function readArchive(bytes: Uint8Array): SceneFile {
  if (bytes.length > MAX_ARCHIVE_BYTES) throw new WireError("回放文件超过 256 MiB");
  try {
    // 先只看目录：解压前按清单核对文件和大小，坏文件不会占满内存
    const sizes = new Map<string, number>();
    unzipSync(bytes, { filter: f => (sizes.set(f.name, f.originalSize), false) });
    const manifestSize = sizes.get("manifest.json");
    if (manifestSize === undefined) throw new WireError("这不是回放文件：压缩包里没有 manifest.json");
    if (manifestSize > LIMITS.manifest) throw new WireError("回放内容大小异常");
    const manifest = json<Manifest>(unzipSync(bytes, { filter: f => f.name === "manifest.json" })["manifest.json"]);
    if (manifest.formatVersion !== 1) throw new WireError("暂不支持回放格式 {0}", [String(manifest.formatVersion)]);
    const wanted: [string, number][] = [
      [manifest.replayModelPath, LIMITS.model],
      [manifest.metadataPath, LIMITS.small],
      [manifest.playersPath, LIMITS.small],
      [manifest.streamPath, MAX_ARCHIVE_BYTES],
    ];
    for (const [name, limit] of wanted) {
      const size = sizes.get(name);
      if (size === undefined) throw new WireError("回放缺少清单指定的文件");
      if (size > limit) throw new WireError("回放内容大小异常");
    }
    const names = new Set(wanted.map(([name]) => name));
    const files = unzipSync(bytes, { filter: f => names.has(f.name) });
    return buildScene(
      json<ReplayModel>(files[manifest.replayModelPath]),
      json<ReplayMetadata>(files[manifest.metadataPath]),
      json<ReplayRoster>(files[manifest.playersPath]),
      files[manifest.streamPath],
    );
  } catch (error) {
    if (error instanceof WireError) throw error;
    if (error instanceof SyntaxError) throw new WireError("回放内容无法解析：{0}", [error.message]);
    throw new WireError("无法打开回放 ZIP，文件可能不完整");
  }
}

function json<T>(bytes: Uint8Array): T {
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}
