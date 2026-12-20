import { Router } from "express";
import { auth } from "../../middleware/authenticate.js";
import { requireRoleFromHeader } from "../../middleware/requireRole.js";
import { getAuditLog } from "./audit.controller.js";

export const auditRoute = Router();

auditRoute.get(
  "/audit-logs",
  auth,
  requireRoleFromHeader("org_admin"),
  getAuditLog,
);
