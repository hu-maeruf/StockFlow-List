import AppError from "../../utils/AppError.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_PAGE = 10000;
const MAX_LIMIT = 50;
const DIGITS_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const MAX_ID = 100000000;
const ALLOWED_FILTER = [
  "actor",
  "action",
  "resource_type",
  "startDate",
  "endDate",
];
const ALLOWED_PAGINATION = ["page", "limit"];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?Z?)?$/;

function validateInt(value, key) {
  if (typeof value !== "string" || !DIGITS_ONLY.test(value)) {
    throw new AppError(400, `${key} must be a positive whole number`);
  }
  const number = Number(value);
  if (number < 1 || number > MAX_ID) {
    throw new AppError(400, `${key} must be between 1 and ${MAX_ID}`);
  }
  return number;
}

function validateString(value, key) {
  if (typeof value !== "string") {
    throw new AppError(400, `${key} should be string`);
  }
  value = value.trim().toLowerCase();
  if (value.length > 100) {
    throw new AppError(400, `${key} is too long`);
  }
  return value;
}

function validateDate(value, key) {
  if (typeof value !== "string" || !DIGITS_ONLY.test(value)) {
    throw new AppError(400, `${key} must be in ISO 8601 format (YYYY-MM-DD)`);
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    throw new AppError(400, `${key} must be a valid calendar date`);
  }

  if (!DATE_REGEX.test(value)) {
    throw new AppError(400, `${key} must be in ISO 8601 format (YYYY-MM-DD)`);
  }
  return date;
}

function filtAudit(query, filtList, orgId) {
  const filtObj = {
    actor: { validate: validateInt, tempSql: "actor_id =" },
    action: { validate: validateString, tempSql: "action_ =" },
    resource_type: { validate: validateString, tempSql: "resource_type =" },
    startDate: { validate: validateDate, tempSql: "created_at >=" },
    endDate: { validate: validateDate, tempSql: "created_at <" },
  };

  const values = [orgId];
  const placeholderSql = [`organization_id = $${values.length}`];

  for (let item = 0; item < filtList.length; item++) {
    const elem = filtList[item];
    if (Object.hasOwn(filtObj, elem)) {
      const temp = filtObj[elem].validate;
      const result = temp(query[elem], elem);
      values.push(result);
      placeholderSql.push(`${filtObj[elem].tempSql} $${values.length}`);
    }
  }
  return { values, placeholderSql };
}

export const validateAudit = (query, orgId) => {
  const unknownKeys = Object.keys(query).filter(
    (key) => !ALLOWED_FILTER.includes(key) && !ALLOWED_PAGINATION.includes(key),
  );
  if (unknownKeys.length > 0) {
    throw new AppError(400, `Invalid query: ${unknownKeys.join(", ")}`);
  }

  const filtList = Object.keys(query).filter((key) =>
    ALLOWED_FILTER.includes(key),
  );

  const { values, placeholderSql } = filtAudit(query, filtList, orgId);

  const validateNumber = (value, key, defaultValue, max) => {
    if (value === undefined) {
      return defaultValue;
    }
    if (typeof value !== "string" || !DIGITS_ONLY.test(value)) {
      throw new AppError(400, `${key} must be a positive whole number`);
    }
    const number = Number(value);
    if (number < 1 || number > max) {
      throw new AppError(400, `${key} must be between 1 and ${max}`);
    }
    return number;
  };

  const page = validateNumber(query.page, "page", DEFAULT_PAGE, MAX_PAGE);
  const limit = validateNumber(query.limit, "limit", DEFAULT_LIMIT, MAX_LIMIT);
  const offset = (page - 1) * limit;
  const pagination = { page, limit, offset };
  return { pagination, values, placeholderSql };
};
