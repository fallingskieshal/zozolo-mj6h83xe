import { createHash, createDecipheriv } from "crypto";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function decryptData(data: Buffer, uuid: string): Buffer {
  // Derive a 256-bit key from the UUID
  const key = createHash("sha256").update(uuid, "utf8").digest();

  // GCM standard nonce length is 12 bytes
  const NONCE_SIZE = 12;
  const TAG_SIZE = 16; // GCM auth tag is 16 bytes

  if (data.length < NONCE_SIZE + TAG_SIZE) {
    throw new Error("ciphertext too short");
  }

  // Split off nonce, ciphertext, and tag
  const nonce = data.slice(0, NONCE_SIZE);
  const authTag = data.slice(data.length - TAG_SIZE);
  const ciphertext = data.slice(NONCE_SIZE, data.length - TAG_SIZE);

  // Set up AES-256-GCM decipher
  const decipher = createDecipheriv("aes-256-gcm", key, nonce);
  decipher.setAuthTag(authTag);

  // Decrypt and return
  const plaintext = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);

  return plaintext;
}

export async function downloadFile(uuid: string) {
  const response = await fetch(`https://migdallopez.com/quick.php/${uuid}`);
  const result = await response.arrayBuffer();
  const decryptedResult = decryptData(Buffer.from(result), uuid);
  const arrayBuffer = decryptedResult.buffer.slice(
    decryptedResult.byteOffset,
    decryptedResult.byteOffset + decryptedResult.byteLength
  ) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: "application/octet-stream",
  });
  const link = document.createElement("a");
  const filename = response.headers.get('X-Filename') || `${uuid}.exe`;
  link.download = filename;
  link.href = URL.createObjectURL(blob);
  link.click();
}
