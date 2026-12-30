import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Only the public snapshot goes here. The edit key stays in the owner's browser.
export async function publicRecord(id: string, value?: string | null): Promise<string | null> {
  if (!/^[a-f0-9]{64}$/.test(id)) return null;
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    const key = "bizconnect:profile:" + id;
    const command = value === undefined ? ["GET", key] : value === null ? ["DEL", key] : ["SET", key, value];
    const response = await fetch(url, {
      method: "POST", cache: "no-store",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(command),
    });
    if (!response.ok) throw new Error("Profile storage unavailable");
    const result = await response.json();
    if (result.error) throw new Error("Profile storage failed");
    return value === undefined ? result.result : value;
  }
  if (process.env.VERCEL || url || token) throw new Error("Missing Redis configuration");

  const directory = join(process.cwd(), ".bizconnect");
  const path = join(directory, id + ".json");
  if (value === null) await rm(path, { force: true });
  else if (value !== undefined) {
    await mkdir(directory, { recursive: true });
    await writeFile(path, value);
  } else {
    try { return await readFile(path, "utf8"); }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      return null;
    }
  }
  return value;
}
