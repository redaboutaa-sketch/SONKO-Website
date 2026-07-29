import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { db, leadsTable } from "@workspace/db";
import { UpdateLeadStatusBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

// ---------------------------------------------------------------------------
// Admin auth middleware
// ---------------------------------------------------------------------------
function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    res.status(503).json({ error: "Admin access is not configured" });
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const token = authHeader.slice(7);
  if (token !== adminPassword) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
}

// ---------------------------------------------------------------------------
// GET /rfq/leads — list all leads
// ---------------------------------------------------------------------------
router.get("/rfq/leads", requireAdminAuth, async (req, res): Promise<void> => {
  try {
    const leads = await db
      .select()
      .from(leadsTable)
      .orderBy(leadsTable.createdAt);

    res.json({ leads, total: leads.length });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch leads");
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

// ---------------------------------------------------------------------------
// PATCH /rfq/leads/:id — update lead status
// ---------------------------------------------------------------------------
router.patch("/rfq/leads/:id", requireAdminAuth, async (req, res): Promise<void> => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid lead ID" });
    return;
  }

  const parsed = UpdateLeadStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid request" });
    return;
  }

  try {
    const [updated] = await db
      .update(leadsTable)
      .set({ submissionStatus: parsed.data.submissionStatus })
      .where(eq(leadsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }

    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Failed to update lead status");
    res.status(500).json({ error: "Failed to update lead" });
  }
});

export default router;
