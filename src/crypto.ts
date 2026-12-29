import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

// 32 bytes, hex encoded, 64 chars. Never leaves the server.
const KEY = Buffer.from(process.env.MASTER_KEY ?? "", "hex");
if (KEY.length !== 32) {
  throw new Error("MASTER_KEY must be 64 hex characters (32 bytes)");
  }

  const aad = (tgId: number) => Buffer.from(`tg:${tgId}`, "utf8");

  /**
   * Layout: [12 byte IV][16 byte tag][ciphertext] -> base64
    * The Telegram ID is bound as AAD, so a row copied to another user fails to open.
     */
     export function seal(plain: string, tgId: number): string {
       const iv = randomBytes(12);
         const c = createCipheriv("aes-256-gcm", KEY, iv);
           c.setAAD(aad(tgId));
             const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
               return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
               }

               export function open(blob: string, tgId: number): string {
                 const buf = Buffer.from(blob, "base64");
                   if (buf.length < 29) throw new Error("ciphertext too short");

                     const iv = buf.subarray(0, 12);
                       const tag = buf.subarray(12, 28);
                         const ct = buf.subarray(28);

                           const d = createDecipheriv("aes-256-gcm", KEY, iv);
                             d.setAAD(aad(tgId));
                               d.setAuthTag(tag);
                                 return Buffer.concat([d.update(ct), d.final()]).toString("utf8");
                                 }