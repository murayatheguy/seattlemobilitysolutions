import { Router, type IRouter } from "express";
import healthRouter from "./health";
import quotesRouter from "./quotes";
import bookingsRouter from "./bookings";
import rentalsRouter from "./rentals";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/quotes", quotesRouter);
router.use("/bookings", bookingsRouter);
router.use("/rentals", rentalsRouter);
router.use("/contact", contactRouter);

export default router;
