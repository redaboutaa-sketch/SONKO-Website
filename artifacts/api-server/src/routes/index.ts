import { Router, type IRouter } from "express";
import healthRouter from "./health";
import rfqRouter from "./rfq";

const router: IRouter = Router();

router.use(healthRouter);
router.use(rfqRouter);

export default router;
