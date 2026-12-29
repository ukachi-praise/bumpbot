import { seal, open } from "./crypto.js";

const tgId = 123456789;
const secret = "abandon ability able about above absent absorb";

const ct = seal(secret, tgId);
console.log("ciphertext:", ct.slice(0, 24) + "…");

console.log("roundtrip:", open(ct, tgId) === secret ? "OK" : "FAIL");

try {
  open(ct, 999);
    console.log("aad: FAIL — opened for the wrong user");
    } catch {
      console.log("aad: OK — rejected the wrong user");
      }

      console.log("iv unique:", seal(secret, tgId) !== ct ? "OK" : "FAIL");