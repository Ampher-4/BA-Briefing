// 在后台线程里解析回放，界面不卡。消息：传入 ArrayBuffer，传回 { scene } 或 { error }。

import { readArchive } from "./archive";

self.onmessage = (event: MessageEvent<ArrayBuffer>) => {
  try {
    const started = performance.now();
    const scene = readArchive(new Uint8Array(event.data));
    self.postMessage({ scene, ms: Math.round(performance.now() - started) });
  } catch (error) {
    self.postMessage({ error: (error as Error).message });
  }
};
