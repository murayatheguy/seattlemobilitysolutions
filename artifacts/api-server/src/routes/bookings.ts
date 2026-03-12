import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { bookingsTable } from "@workspace/db/schema";
import { CreateBookingBody } from "@workspace/api-zod";

const router: IRouter = Router();

function generateConfirmationNumber(): string {
  const prefix = "MRT";
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${dateStr}-${random}`;
}

router.post("/", async (req, res) => {
  const body = CreateBookingBody.parse(req.body);

  const confirmationNumber = generateConfirmationNumber();

  const [booking] = await db
    .insert(bookingsTable)
    .values({
      confirmationNumber,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      serviceType: body.serviceType,
      pickupAddress: body.pickupAddress,
      dropoffAddress: body.dropoffAddress,
      pickupDate: body.pickupDate,
      pickupTime: body.pickupTime,
      roundTrip: body.roundTrip,
      specialRequirements: body.specialRequirements ?? null,
      estimatedCost: body.estimatedCost?.toString() ?? null,
      status: "pending",
    })
    .returning();

  res.status(201).json({
    id: booking.id,
    confirmationNumber: booking.confirmationNumber,
    firstName: booking.firstName,
    lastName: booking.lastName,
    email: booking.email,
    phone: booking.phone,
    serviceType: booking.serviceType,
    pickupAddress: booking.pickupAddress,
    dropoffAddress: booking.dropoffAddress,
    pickupDate: booking.pickupDate,
    pickupTime: booking.pickupTime,
    roundTrip: booking.roundTrip,
    specialRequirements: booking.specialRequirements,
    estimatedCost: booking.estimatedCost ? parseFloat(booking.estimatedCost) : null,
    status: booking.status,
    createdAt: booking.createdAt.toISOString(),
  });
});

router.get("/", async (_req, res) => {
  const bookings = await db.select().from(bookingsTable).orderBy(bookingsTable.createdAt);

  res.json(
    bookings.map((b) => ({
      id: b.id,
      confirmationNumber: b.confirmationNumber,
      firstName: b.firstName,
      lastName: b.lastName,
      email: b.email,
      phone: b.phone,
      serviceType: b.serviceType,
      pickupAddress: b.pickupAddress,
      dropoffAddress: b.dropoffAddress,
      pickupDate: b.pickupDate,
      pickupTime: b.pickupTime,
      roundTrip: b.roundTrip,
      specialRequirements: b.specialRequirements,
      estimatedCost: b.estimatedCost ? parseFloat(b.estimatedCost) : null,
      status: b.status,
      createdAt: b.createdAt.toISOString(),
    }))
  );
});

export default router;
