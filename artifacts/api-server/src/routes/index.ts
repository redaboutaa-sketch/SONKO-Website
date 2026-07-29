import { Router, type IRouter } from "express";
import healthRouter from "./health";
import rfqRouter from "./rfq";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(rfqRouter);

export default router;
