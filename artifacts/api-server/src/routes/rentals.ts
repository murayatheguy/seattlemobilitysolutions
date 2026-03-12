import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { rentalsTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rentals = await db.select().from(rentalsTable).orderBy(rentalsTable.name);

  res.json(
    rentals.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      description: r.description,
      dailyRate: parseFloat(r.dailyRate),
      weeklyRate: parseFloat(r.weeklyRate),
      monthlyRate: parseFloat(r.monthlyRate),
      available: r.available,
      imageUrl: r.imageUrl,
    }))
  );
});

export default router;
