import type { VercelRequest, VercelResponse } from "@vercel/node";
import { runWorkflow } from "../src/agent";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).send("Only POST");
  }

  try {
    const { from, subject, body, platform } = req.body ?? {};

    const input_as_text =
      `Plateforme: ${platform ?? ""}\n` +
      `De: ${from ?? ""}\n` +
      `Objet: ${subject ?? ""}\n\n` +
      `${body ?? ""}`;

    const result = await runWorkflow({ input_as_text });

    return res.status(200).json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
