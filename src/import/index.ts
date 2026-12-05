// 导入回放：在 Web Worker 里解压并整理，返回回放查看器用的场景文件。
// 解析代码和单位表只在 Worker 里加载，不进页面的主包。

import { MessageError } from "../i18n";
import type { SceneFile } from "../replay";

export function importReplay(file: Blob): Promise<{ scene: SceneFile; ms: number }> {
  return file.arrayBuffer().then(buffer => new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (event: MessageEvent<{ scene?: SceneFile; ms?: number; error?: string; issue?: Pick<MessageError, "source" | "args"> }>) => {
      worker.terminate();
      if (event.data.scene) resolve({ scene: event.data.scene, ms: event.data.ms ?? 0 });
      else if (event.data.issue) reject(new MessageError(event.data.issue.source, event.data.issue.args));
      else reject(event.data.error ? new Error(event.data.error) : new MessageError("无法读取回放"));
    };
    worker.onerror = event => {
      worker.terminate();
      reject(event.message ? new Error(event.message) : new MessageError("解析回放的后台线程出错"));
    };
    worker.postMessage(buffer, [buffer]);
  }));
}
