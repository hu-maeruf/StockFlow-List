# StockFlow Lite

A multi-tenant inventory and order fulfillment REST API. Many businesses use one system, and each sees only its own data.

## The problem
Small shops and wholesalers often track stock in notebooks or spreadsheets. That leads to overselling (the same units promised twice), stock that disappears when moved between storage places, and no record of what happened.

## What it does
- **Organizations and roles:** one user can belong to several organizations, with a different role in each (`org_admin`, `staff`, `viewer`).
- **Catalog:** products, warehouses and customers.
- **Inventory:** stock-in, transfers between warehouses and a movement history for every change.
- **Orders:** idempotent order creation, then reserve, confirm, fulfill, and cancel with automatic release of expired reservations.
- **Audit logs:** organization admins can review membership, inventory, and order events, including automatically expired reservations. Results are organization-scoped and support filtering and pagination.

## Design decisions
- **Tenant isolation:** another organization's data returns 404, as if it didn't exist.
- **Role-based access:** the role is checked against the database on every request, not trusted from the token.
- **No overselling:** row-level locks (`SELECT ... FOR UPDATE`) in a fixed order, so two simultaneous reservations cannot both take the last units.
- **Idempotency:** repeating a request with the same `Idempotency-Key` never creates a second order, and a changed body with the same key returns 409.
- **Safe SQL and validation:** parameterized queries and strict input validation.

## Tech stack
Node.js, Express, PostgreSQL, JWT, bcrypt.

## Status
In progress. Audit event recording and the organization-scoped audit-log endpoint are implemented. Remaining work includes:
- Aligning all inventory movement writers with the database movement-type constraint and verifying reservation, release, fulfillment, and expiry flows.
- A full lifecycle test collection in Postman.
- Deployment and API documentation.
