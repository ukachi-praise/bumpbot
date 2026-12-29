import { createClient } from "@supabase/supabase-js";

const db = createClient(
  process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!,
      { auth: { persistSession: false } },
      );

      export type Account = {
        id: string;
          tg_id: number;
            pubkey: string;
              ct: string;
                source: string;
                  is_active: boolean;
                  };

                  export async function ensureUser(tgId: number, username?: string) {
                    await db.from("users")
                        .upsert({ tg_id: tgId, username: username ?? null },
                                    { onConflict: "tg_id", ignoreDuplicates: true });
                                    }

                                    export async function getUser(tgId: number) {
                                      const { data } = await db.from("users").select("*").eq("tg_id", tgId).maybeSingle();
                                        return data;
                                        }

                                        export async function setStep(tgId: number, step: string) {
                                          await db.from("users").update({ step }).eq("tg_id", tgId);
                                          }

                                          export async function addAccount(a: {
                                            tgId: number; pubkey: string; ct: string; source: string;
                                            }) {
                                              const { data, error } = await db.from("accounts")
                                                  .upsert(
                                                        { tg_id: a.tgId, pubkey: a.pubkey, ct: a.ct, source: a.source },
                                                              { onConflict: "tg_id,pubkey" },
                                                                  )
                                                                      .select("id")
                                                                          .single();
                                                                            if (error) throw error;
                                                                              await setActive(a.tgId, a.pubkey);
                                                                                return data.id as string;
                                                                                }

                                                                                export async function setActive(tgId: number, pubkey: string) {
                                                                                  await db.rpc("set_active", { p_tg: tgId, p_pubkey: pubkey });
                                                                                  }

                                                                                  export async function activeAccount(tgId: number): Promise<Account | null> {
                                                                                    const { data } = await db.from("accounts")
                                                                                        .select("*").eq("tg_id", tgId).eq("is_active", true).maybeSingle();
                                                                                          return data;
                                                                                          }

                                                                                          export async function listAccounts(tgId: number): Promise<Account[]> {
                                                                                            const { data } = await db.from("accounts")
                                                                                                .select("*").eq("tg_id", tgId).order("created_at");
                                                                                                  return data ?? [];
                                                                                                  }

                                                                                                  export async function addCredits(tgId: number, n: number) {
                                                                                                    await db.rpc("add_credits", { p_tg: tgId, p_n: n });
                                                                                                    }

                                                                                                    export async function hasClaimed(tgId: number) {
                                                                                                      const { data } = await db.from("claims").select("tg_id").eq("tg_id", tgId).maybeSingle();
                                                                                                        return !!data;
                                                                                                        }

                                                                                                        export async function tryClaim(tgId: number, code: string) {
                                                                                                          const { data, error } = await db.rpc("claim_gift", { p_tg: tgId, p_code: code });
                                                                                                            if (error) return false;
                                                                                                              return data === true;
                                                                                                              }

                                                                                                              export async function getGift(code: string) {
                                                                                                                const { data } = await db.from("gifts").select("*").eq("code", code).maybeSingle();
                                                                                                                  return data;
                                                                                                                  }

                                                                                                                  export { db };