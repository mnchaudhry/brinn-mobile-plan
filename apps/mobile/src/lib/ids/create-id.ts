const toHex = (length: number) => Array.from({ length }, () => Math.floor(Math.random() * 16).toString(16)).join('');

export const createId = () => `${toHex(8)}-${toHex(4)}-4${toHex(3)}-a${toHex(3)}-${toHex(12)}`;
