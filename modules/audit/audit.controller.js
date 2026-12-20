import { validateAudit } from "./audit.validation.js";
import AppError from "../../utils/AppError.js";
import { retrieveAuditLog } from "./audit.service.js";

export const getAuditLog = async (req, res) => {
  try {
    const { pagination, values, placeholderSql } = validateAudit(
      req.query,
      req.orgID,
    );
    const audit = await retrieveAuditLog(pagination, values, placeholderSql);
    return res.status(200).json({
      audit,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
      },
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }

    console.error(error);
    return res.status(500).json({
      message: "Unexpected Error Occurred",
    });
  }
};
