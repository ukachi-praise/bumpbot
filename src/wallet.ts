import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { mnemonicToSeedSync, validateMnemonic } from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english";
import { derivePath } from "ed25519-hd-key";
import bs58 from "bs58";

export const LAMPORTS = 1_000_000_000;

export const conn = new Connection(
  process.env.RPC_URL ?? "https://api.mainnet-beta.solana.com",
    "confirmed",
    );

    export type Parsed = {
      kp: Keypair;
        source: "mnemonic" | "privkey";
          path?: string;
            secret: string;
            };

            export function normalize(raw: string) {
              return raw.toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
              }

              export function parseSecret(raw: string): Parsed {
                const s = raw.trim();

                  // base58 private key
                    if (/^[1-9A-HJ-NP-Za-km-z]{80,90}$/.test(s)) {
                        return { kp: Keypair.fromSecretKey(bs58.decode(s)), source: "privkey", secret: s };
                          }

                            const norm = normalize(s);
                              const count = norm.split(" ").length;
                                if (count !== 12 && count !== 24) throw new Error("WORD_COUNT");
                                  if (!validateMnemonic(norm, wordlist)) throw new Error("CHECKSUM");

                                    const seed = mnemonicToSeedSync(norm);
                                      const path = "m/44'/501'/0'/0'";
                                        const { key } = derivePath(path, seed.toString("hex"));

                                          return { kp: Keypair.fromSeed(key), source: "mnemonic", path, secret: norm };
                                          }

                                          export async function balanceOf(pubkey: string) {
                                            return conn.getBalance(new PublicKey(pubkey));
                                            }

                                            export const short = (a: string) => `${a.slice(0, 4)}…${a.slice(-4)}`;