import db from "../../config/db.js";

export const retrieveAuditLog = async (pagination, values, placeholderSql) => {
  const offset = pagination.offset;
  const limit = pagination.limit;
  values.push(limit, offset);
  const audit = await db.query(
    `SELECT actor_id, action_, resource_type, resource_id, created_at FROM audit_logs WHERE ${placeholderSql.join(" AND ")} ORDER BY created_at DESC, audit_id DESC LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values,
  );
  return audit.rows;
};
