import { Router, type IRouter } from "express";
import { CalculateQuoteBody } from "@workspace/api-zod";

const router: IRouter = Router();

const BASE_FARES: Record<string, number> = {
  wheelchair: 35,
  gurney: 75,
  ambulatory: 20,
};

const RATE_PER_MILE: Record<string, number> = {
  wheelchair: 2.5,
  gurney: 4.0,
  ambulatory: 1.75,
};

router.post("/calculate", (req, res) => {
  const body = CalculateQuoteBody.parse(req.body);
  const { serviceType, distanceMiles, roundTrip } = body;

  const baseFare = BASE_FARES[serviceType] ?? 35;
  const ratePerMile = RATE_PER_MILE[serviceType] ?? 2.5;
  const distanceFee = distanceMiles * ratePerMile;
  const tripCost = baseFare + distanceFee;
  const roundTripFee = roundTrip ? tripCost * 0.8 : 0;
  const estimatedCost = tripCost + roundTripFee;

  res.json({
    estimatedCost: Math.round(estimatedCost * 100) / 100,
    baseFare: Math.round(baseFare * 100) / 100,
    distanceFee: Math.round(distanceFee * 100) / 100,
    roundTripFee: Math.round(roundTripFee * 100) / 100,
    breakdown: {
      serviceType,
      distanceMiles,
      roundTrip,
    },
  });
});

export default router;
