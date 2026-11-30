import { Router } from "express";
import { auth } from "../../middleware/authenticate.js";
import { requireRoleFromHeader } from "../../middleware/requireRole.js";
import {
  postOrders,
  reserveOrderByID,
  confirmOrder,
  cancelOrderById,
  fulfillOrderById,
  getOrders,
  getOrderByID,
} from "./orders.controller.js";

export const orderRoute = Router();

orderRoute.post(
  "/orders",
  auth,
  requireRoleFromHeader("org_admin", "staff"),
  postOrders,
);
orderRoute.post(
  "/orders/:orderId/reserve",
  auth,
  requireRoleFromHeader("org_admin", "staff"),
  reserveOrderByID,
);
orderRoute.post(
  "/orders/:orderId/confirm",
  auth,
  requireRoleFromHeader("org_admin", "staff"),
  confirmOrder,
);

orderRoute.post(
  "/orders/:orderId/cancel",
  auth,
  requireRoleFromHeader("org_admin", "staff"),
  cancelOrderById,
);

orderRoute.post(
  "/orders/:orderId/fulfill",
  auth,
  requireRoleFromHeader("org_admin", "staff"),
  fulfillOrderById,
);

orderRoute.get(
  "/orders",
  auth,
  requireRoleFromHeader("org_admin", "staff", "viewer"),
  getOrders,
);

orderRoute.get(
  "/orders/:orderId",
  auth,
  requireRoleFromHeader("org_admin", "staff", "viewer"),
  getOrderByID,
);
