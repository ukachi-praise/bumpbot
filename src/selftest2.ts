import { parseSecret } from "./wallet.js";

const PHRASE = "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";

const p = parseSecret(PHRASE);
console.log("addr:", p.kp.publicKey.toBase58());
console.log("path:", p.path);

for (const [label, input] of [
  ["short", "abandon abandon abandon"],
    ["typo", "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon zzzz"],
    ] as const) {
      try { parseSecret(input); console.log(label, "FAIL — accepted"); }
        catch (e: any) { console.log(label, "OK —", e.message); }
        }

        const pk = await import("bs58").then((m) => m.default.encode(p.kp.secretKey));
        const round = parseSecret(pk);
        console.log("privkey roundtrip:", round.kp.publicKey.equals(p.kp.publicKey) ? "OK" : "FAIL");