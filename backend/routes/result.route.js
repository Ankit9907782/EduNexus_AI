// import express from "express";
// import { createDailyResult, getDailyResults } from "../controllers/result.controller.js";

// const router = express.Router();

// router.post("/create", createDailyResult);
// router.get("/:studentId", getDailyResults);

// export default router;


import express from "express";
import {
  createDailyResult,
  getDailyResults
} from "../controllers/result.controller.js";

const router = express.Router();

router.post("/create", createDailyResult);
router.get("/:studentId", getDailyResults);

export default router;
