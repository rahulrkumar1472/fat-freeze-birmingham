import fs from "node:fs/promises";
import path from "node:path";

const submissionsDir = path.join(process.cwd(), "data", "submissions");

async function ensureFile(filePath: string) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, "[]\n", "utf-8");
  }
}

export async function appendSubmission<T extends Record<string, unknown>>(
  fileName: string,
  payload: T,
) {
  const filePath = path.join(submissionsDir, fileName);
  await ensureFile(filePath);

  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(raw || "[]") as T[];
  parsed.push(payload);

  await fs.writeFile(filePath, `${JSON.stringify(parsed, null, 2)}\n`, "utf-8");
}
