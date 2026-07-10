import { Router } from "express";
import { db, pageViewsTable } from "@workspace/db";
import { insertPageViewSchema } from "@workspace/db";
import { count, countDistinct, desc, gte, sql } from "drizzle-orm";
import { logger } from "../lib/logger";

const analyticsRouter = Router();

analyticsRouter.post("/analytics/track", async (req, res) => {
  const parsed = insertPageViewSchema.safeParse({
    ...req.body,
    userAgent: req.headers["user-agent"] ?? req.body.userAgent,
  });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid payload" });
    return;
  }
  try {
    await db.insert(pageViewsTable).values(parsed.data);
    res.status(201).json({ ok: true });
  } catch (err) {
    logger.error(err, "Failed to track event");
    res.status(500).json({ error: "Internal server error" });
  }
});

analyticsRouter.get("/analytics/stats", async (_req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate() - 6);

    const [totalRow] = await db
      .select({ views: count(), sessions: countDistinct(pageViewsTable.sessionId) })
      .from(pageViewsTable);

    const [todayRow] = await db
      .select({ views: count(), sessions: countDistinct(pageViewsTable.sessionId) })
      .from(pageViewsTable)
      .where(gte(pageViewsTable.createdAt, startOfToday));

    const [weekRow] = await db
      .select({ views: count() })
      .from(pageViewsTable)
      .where(gte(pageViewsTable.createdAt, startOfWeek));

    const topSections = await db
      .select({ section: pageViewsTable.section, views: count() })
      .from(pageViewsTable)
      .groupBy(pageViewsTable.section)
      .orderBy(desc(count()))
      .limit(10);

    const dailyRaw = await db
      .select({
        date: sql<string>`date_trunc('day', ${pageViewsTable.createdAt})::date::text`,
        views: count(),
        sessions: countDistinct(pageViewsTable.sessionId),
      })
      .from(pageViewsTable)
      .where(gte(pageViewsTable.createdAt, startOfWeek))
      .groupBy(sql`date_trunc('day', ${pageViewsTable.createdAt})::date::text`)
      .orderBy(sql`date_trunc('day', ${pageViewsTable.createdAt})::date::text`);

    const referrersRaw = await db
      .select({ referrer: pageViewsTable.referrer, cnt: count() })
      .from(pageViewsTable)
      .where(sql`${pageViewsTable.referrer} IS NOT NULL`)
      .groupBy(pageViewsTable.referrer)
      .orderBy(desc(count()))
      .limit(5);

    res.json({
      totalViews: totalRow?.views ?? 0,
      totalSessions: totalRow?.sessions ?? 0,
      todayViews: todayRow?.views ?? 0,
      todaySessions: todayRow?.sessions ?? 0,
      weekViews: weekRow?.views ?? 0,
      topSections,
      dailyStats: dailyRaw,
      topReferrers: referrersRaw.map((r) => r.referrer ?? "direct"),
    });
  } catch (err) {
    logger.error(err, "Failed to fetch stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default analyticsRouter;
