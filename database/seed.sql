BEGIN;

INSERT INTO products (organization_id, sku, product_name, price)
VALUES
  (1, 'DEMO-001', 'Everyday Backpack', 39.99),
  (1, 'DEMO-002', 'Stainless Water Bottle', 14.50),
  (1, 'DEMO-003', 'Wireless Mouse', 24.99),
  (2, 'DEMO-004', 'Mechanical Keyboard', 79.00),
  (2, 'DEMO-005', 'USB-C Hub', 32.75),
  (2, 'DEMO-006', 'Laptop Stand', 45.00),
  (2, 'DEMO-007', 'Desk Lamp', 28.50),
  (3, 'DEMO-008', 'Notebook Set', 12.99),
  (3, 'DEMO-009', 'Bluetooth Speaker', 54.95),
  (3, 'DEMO-010', 'Portable Charger', 29.99)
ON CONFLICT (organization_id, sku) DO NOTHING;

INSERT INTO warehouses (organization_id, warehouse_name, warehouse_loc)
VALUES
  (1, 'Acme Central Warehouse', 'New York'),
  (1, 'Masjid Main Storage', 'Kuala Lumpur'),
  (2, 'Eco Shop Warehouse', 'Penang'),
  (2, 'North Distribution Center', 'Chicago'),
  (3, 'Eastside Stockroom', 'Boston'),
  (3, 'West Regional Warehouse', 'Seattle')
ON CONFLICT (organization_id, warehouse_name) DO NOTHING;

INSERT INTO customers (organization_id, customer_name, customer_email)
VALUES
  (1, 'Avery Kim', 'avery.kim@example.com'),
  (1, 'Noah Patel', 'noah.patel@example.com'),
  (1, 'Sofia Rossi', 'sofia.rossi@example.com'),
  (2, 'Liam Chen', 'liam.chen@example.com'),
  (2, 'Maya Okafor', 'maya.okafor@example.com'),
  (2, 'Ethan Brooks', 'ethan.brooks@example.com'),
  (3, 'Amara Singh', 'amara.singh@example.com'),
  (3, 'Lucas Silva', 'lucas.silva@example.com'),
  (3, 'Zara Haddad', 'zara.haddad@example.com'),
  (3, 'Owen Nakamura', 'owen.nakamura@example.com')
ON CONFLICT (organization_id, customer_email) DO NOTHING;

COMMIT;