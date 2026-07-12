import { Router, type IRouter } from "express";
import healthRouter from "./health";
import analyticsRouter from "./analytics";
import settingsRouter from "./settings";
import githubRouter from "./github";

const router: IRouter = Router();

router.use(healthRouter);
router.use(analyticsRouter);
router.use(settingsRouter);
router.use(githubRouter);

export default router;
