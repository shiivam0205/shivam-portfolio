import { Router } from "express";
import { db, siteConfigTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "../lib/logger";

const settingsRouter = Router();

async function ensureDefaults() {
  const existing = await db.select().from(siteConfigTable).where(eq(siteConfigTable.key, "available_for_hire"));
  if (existing.length === 0) {
    await db.insert(siteConfigTable).values({ key: "available_for_hire", value: "true" });
  }
}

ensureDefaults().catch((e) => logger.error(e, "Failed to seed site config"));

settingsRouter.get("/settings", async (_req, res) => {
  try {
    const rows = await db.select().from(siteConfigTable);
    const config = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    res.json({ availableForHire: config["available_for_hire"] === "true" });
  } catch (err) {
    logger.error(err, "Failed to fetch settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

settingsRouter.patch("/settings", async (req, res) => {
  const { availableForHire } = req.body as { availableForHire?: boolean };
  if (typeof availableForHire !== "boolean") {
    res.status(400).json({ error: "availableForHire must be a boolean" });
    return;
  }
  try {
    await db
      .insert(siteConfigTable)
      .values({ key: "available_for_hire", value: String(availableForHire) })
      .onConflictDoUpdate({ target: siteConfigTable.key, set: { value: String(availableForHire) } });
    res.json({ availableForHire });
  } catch (err) {
    logger.error(err, "Failed to update settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default settingsRouter;
