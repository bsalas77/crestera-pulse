import { Router } from "express";
import { authenticate, requireRole } from "../auth/authMiddleware";
import {
  listAssets,
  listControls,
  listIncidents,
  listLossEvents,
  listMetrics,
  listRisks,
} from "../controllers/entityController";

export const entityRoutes = Router();

entityRoutes.use(authenticate);

// These lists are unfiltered (every category, every amount), so a role gets one only
// when its own dashboard draws on that data as a whole. The CISO dashboard, for example,
// shows cyber risks only, so /risks (every risk) is not open to CISO.
entityRoutes.get("/assets", requireRole("CIO", "BOARD"), listAssets);
entityRoutes.get("/risks", requireRole("CRO", "BOARD"), listRisks);
entityRoutes.get("/controls", requireRole("CISO", "CRO", "BOARD"), listControls);
entityRoutes.get("/incidents", requireRole("CRO", "BOARD"), listIncidents);
entityRoutes.get("/loss-events", requireRole("CRO", "BOARD"), listLossEvents);
entityRoutes.get("/metrics", requireRole("BOARD"), listMetrics);
