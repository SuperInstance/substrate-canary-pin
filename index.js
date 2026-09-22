// substrate-canary-pin: FNV-1a 64-bit pinned to fleet canary.
// The fleet canary hash is 0x024a555471370b18d = fnv1a-64('café Δ 日本語').
// Use CANARY_HASH to verify cross-language hash compatibility (Python/JS/Rust/C).

const FNV_OFFSET = 0xcbf29ce484222325n;
const FNV_PRIME = 0x100000001b3n;
const MASK_64 = 0xffffffffffffffffn;

// Canonical canary input
const CANARY_INPUT = 'café Δ 日本語';
const CANARY_HASH = 0x024a555471370b18dn; // bigint

function fnv1a64(str) {
  const bytes = Buffer.from(String(str), 'utf-8');
  let h = FNV_OFFSET;
  for (let i = 0; i < bytes.length; i++) {
    h = BigInt(h ^ BigInt(bytes[i]));
    h = BigInt(h * FNV_PRIME);
  }
  return BigInt(h & MASK_64);
}

function verifyCanary(input = CANARY_INPUT) {
  const h = fnv1a64(input);
  return {
    input,
    hash_hex: '0x' + h.toString(16).padStart(16, '0'),
    expected: '0x024a555471370b18d',
    match: h === CANARY_HASH,
  };
}

function fnv1a64Hex(str) {
  const h = fnv1a64(str);
  return '0x' + h.toString(16).padStart(16, '0');
}

module.exports = {
  CANARY_INPUT,
  CANARY_HASH,
  fnv1a64,
  fnv1a64Hex,
  verifyCanary,
};
