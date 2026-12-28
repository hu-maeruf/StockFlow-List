BEGIN;

CREATE TABLE audit_logs(
  audit_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(organization_id),
  actor_id INT NOT NULL, FOREIGN KEY (organization_id, actor_id ) REFERENCES organization_members(organization_id, user_id),
  action_ VARCHAR(100) NOT NULL,
  resource_type VARCHAR(100) NOT NULL,
  resource_id INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_org_date ON audit_logs (organization_id, created_at DESC);
CREATE INDEX idx_audit_logs_org_action ON audit_logs (organization_id, action_);
CREATE INDEX idx_audit_logs_org_resource ON audit_logs (organization_id, resource_type, resource_id);
CREATE INDEX idx_audit_logs_org_actor ON audit_logs (organization_id, actor_id);

COMMIT;