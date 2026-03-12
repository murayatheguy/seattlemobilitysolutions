import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db/schema";
import { SubmitContactBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/", async (req, res) => {
  const body = SubmitContactBody.parse(req.body);

  await db.insert(contactsTable).values({
    name: body.name,
    email: body.email,
    phone: body.phone ?? null,
    subject: body.subject ?? null,
    message: body.message,
  });

  res.json({
    success: true,
    message: "Thank you for your message! We will get back to you within 24 hours.",
  });
});

export default router;
