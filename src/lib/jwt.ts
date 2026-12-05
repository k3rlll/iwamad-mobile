export type TokenPayload = {
  user_id: string;
  email?: string;
  iat: number;
  exp: number;
};

const base64url = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

export function decodeTokenPayload(token: string): TokenPayload {
  const parts = token.split('.');
  const payload = parts[1];
  if (parts.length !== 3 || !payload || payload.length % 4 === 1) {
    throw new Error('Invalid token payload');
  }

  let utf8 = '';
  let buffer = 0;
  let bits = 0;

  for (const character of payload) {
    const digit = base64url.indexOf(character);
    if (digit === -1) {
      throw new Error('Invalid token payload');
    }

    buffer = (buffer << 6) | digit;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      const byte = (buffer >> bits) & 255;
      utf8 += '%' + byte.toString(16).padStart(2, '0');
    }
  }

  const decoded = JSON.parse(decodeURIComponent(utf8));
  if (
    typeof decoded?.user_id !== 'string' ||
    !Number.isFinite(decoded.iat) ||
    !Number.isFinite(decoded.exp)
  ) {
    throw new Error('Invalid token payload');
  }

  return decoded;
}
