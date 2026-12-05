// 回放数据流的线格式：类 protobuf 的字段（变长整数、长度前缀的字节串、定长 32 / 64 位），
// 外加游戏自己的带长度数据包和位置更新包。与 BAX 的 crates/bax-engine/src/replay_scene.rs 是同一套解码。

import { MessageError } from "../i18n";

export class WireError extends MessageError {}

/** 一条消息的字段；同一编号出现多次时取最后一个。 */
export class Fields {
  constructor(private readonly list: [number, number | Uint8Array][]) {}

  static parse(data: Uint8Array) {
    return new Reader(data).fields();
  }

  get(n: number) {
    for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i][0] === n) return this.list[i][1];
    return undefined;
  }

  int(n: number): number | null {
    const v = this.get(n);
    return typeof v === "number" ? v : null;
  }

  bytes(n: number): Uint8Array | null {
    const v = this.get(n);
    return v instanceof Uint8Array ? v : null;
  }

  needInt(n: number) {
    const v = this.int(n);
    if (v === null) throw new WireError("回放记录缺少字段 {0}", [n]);
    return v;
  }

  needBytes(n: number) {
    const v = this.bytes(n);
    if (v === null) throw new WireError("回放记录缺少字段 {0}", [n]);
    return v;
  }

  f32(n: number) {
    const b = this.bytes(n);
    return b && b.length === 4 ? new DataView(b.buffer, b.byteOffset, 4).getFloat32(0, true) : 0;
  }

  /** 所有字段（流的最外层要按顺序逐条处理）。 */
  entries() { return this.list; }
}

export class Reader {
  pos = 0;
  private view: DataView;

  constructor(readonly data: Uint8Array) {
    this.view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  }

  take(count: number) {
    const stop = this.pos + count;
    if (count < 0 || stop > this.data.length) throw new WireError("回放记录不完整");
    const out = this.data.subarray(this.pos, stop);
    this.pos = stop;
    return out;
  }

  byte() {
    if (this.pos >= this.data.length) throw new WireError("回放记录不完整");
    return this.data[this.pos++];
  }

  /** 变长整数；有符号 int32 在移除高位符号扩展后精确读取。 */
  varint(asInt32 = false) {
    let value = 0;
    for (let shift = 0; shift < 70; shift += 7) {
      const b = this.byte();
      // Negative protobuf int32s are sign-extended to ten bytes. Keep their low
      // bits before JS number rounding can discard the building identifier.
      if (!asInt32 || shift < 32) value += (b & 127) * 2 ** shift;
      if (b < 128) return asInt32 ? value | 0 : value;
    }
    throw new WireError("回放里的变长整数过长");
  }

  signed() {
    const v = this.varint();
    return v % 2 ? -(v + 1) / 2 : v / 2;
  }

  blob() {
    return this.take(this.varint());
  }

  f32() {
    const at = this.pos;
    this.take(4);
    return this.view.getFloat32(at, true);
  }

  /** 从当前位置读到末尾的全部字段。 */
  fields(int32Field?: number) {
    const out: [number, number | Uint8Array][] = [];
    while (this.pos < this.data.length) {
      const tag = this.varint();
      const n = Math.floor(tag / 8), wire = tag % 8;
      if (n === 0) throw new WireError("回放里有无效的字段编号");
      let value: number | Uint8Array;
      if (wire === 0) value = this.varint(n === int32Field);
      else if (wire === 2) value = this.blob();
      else if (wire === 1) value = this.take(8);
      else if (wire === 5) value = this.take(4);
      else throw new WireError("回放里有不支持的字段类型 {0}", [wire]);
      out.push([n, value]);
    }
    return new Fields(out);
  }
}

/** 带 header 字节前缀和两字节长度的数据包。 */
export function sizedPacket(payload: Uint8Array, header: number) {
  const reader = new Reader(payload);
  reader.take(header);
  const size = reader.take(2);
  if (size[0] + size[1] * 256 !== payload.length - reader.pos) throw new WireError("回放数据包长度不符");
  return reader;
}

/** 位置更新包：每个实体的编号和可能缺省的 x、y、z（Unity 坐标）。 */
export function transforms(payload: Uint8Array) {
  const packet = sizedPacket(payload, 1);
  packet.varint(); // 帧号
  packet.varint(); // 服务器时钟
  const count = packet.varint();
  const out: [number, (number | null)[]][] = [];
  for (let k = 0; k < count; k++) {
    const net = packet.signed();
    let mask = packet.byte();
    if (mask === 0) {
      const subtype = packet.byte();
      if (subtype === 1 || subtype === 2) {
        mask = 255;
        packet.signed(); // 父实体
      } else if (subtype) {
        throw new WireError("回放里有未知的位置更新");
      }
    }
    // xyz、四元数 xyzw、缩放 xyz；第 7 位以后共用最后一位掩码。只用前三个
    const values: (number | null)[] = [];
    for (let c = 0; c < 10; c++) values.push(mask & (1 << Math.min(c, 7)) ? packet.f32() : null);
    out.push([net, values.slice(0, 3)]);
  }
  return out;
}

/** 嵌套消息里的浮点字段 1、2、3（Unity x、y、z）。 */
export function vector(raw: Uint8Array | null): [number, number, number] | null {
  if (!raw || !raw.length) return null;
  const parts = Fields.parse(raw);
  return [parts.f32(1), parts.f32(2), parts.f32(3)];
}
