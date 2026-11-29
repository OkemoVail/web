// Add a maximum to the toolchain's otherwise unbounded linear memory.
// These pinned modules define one memory; reject unexpected layouts.
function boundedWasm(buffer, maximumPages) {
  const bytes = new Uint8Array(buffer);
  const read = offset => {
    let value = 0, shift = 0;
    do {
      if (offset >= bytes.length || shift > 28) throw new Error('Invalid WASM memory section.');
      const byte = bytes[offset++]; value += (byte & 127) * 2 ** shift; shift += 7;
      if (!(byte & 128)) return [value, offset];
    } while (true);
  };
  const encode = value => {
    const result = [];
    do { const byte = value & 127; value >>>= 7; result.push(byte | (value ? 128 : 0)); } while (value);
    return result;
  };
  for (let offset = 8; offset < bytes.length;) {
    const type = bytes[offset], [size, start] = read(offset + 1), end = start + size;
    if (type === 5) {
      const [count, flagsAt] = read(start), [flags, minAt] = read(flagsAt), [minimum, afterMin] = read(minAt);
      if (count !== 1 || flags > 1 || minimum > maximumPages) throw new Error('Unexpected toolchain memory layout.');
      const existingMax = flags === 1 ? read(afterMin)[0] : maximumPages;
      const payload = new Uint8Array([1, 1, ...encode(minimum), ...encode(Math.min(existingMax, maximumPages))]);
      const header = new Uint8Array([5, ...encode(payload.length)]);
      const result = new Uint8Array(offset + header.length + payload.length + bytes.length - end);
      result.set(bytes.subarray(0, offset)); result.set(header, offset);
      result.set(payload, offset + header.length); result.set(bytes.subarray(end), offset + header.length + payload.length);
      return result;
    }
    offset = end;
  }
  throw new Error('Toolchain memory section not found.');
}
