-- Estimates sent from the website cost estimator (/estimate).
--
-- Kept apart from `enquiries`: an estimate is a structured request (chosen
-- features, sizes, a computed price), not a free-text message, and mixing
-- the two would leave half the columns empty in every row.
--
-- The price columns are written by the Worker, which recalculates them from
-- the chosen features with src/lib/quote.js. Nothing the browser says about
-- price is stored.
--
-- Apply with:
--   npx wrangler d1 migrations apply hardik-enquiries --local   (dev)
--   npx wrangler d1 migrations apply hardik-enquiries --remote  (production)

CREATE TABLE IF NOT EXISTS estimates (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,

  -- Submitted by the visitor
  name           TEXT NOT NULL,
  phone          TEXT NOT NULL,          -- digits only, as typed
  business       TEXT,
  business_type  TEXT,
  description    TEXT NOT NULL DEFAULT '',
  features       TEXT NOT NULL,          -- JSON array of feature ids
  options        TEXT NOT NULL,          -- JSON object: pages, items, language, ...

  -- Computed by the Worker
  package        TEXT NOT NULL,          -- starter | standard | advanced
  total          INTEGER NOT NULL,       -- rupees
  quote          TEXT NOT NULL,          -- JSON: lines, on-request items, delivery

  -- Your pipeline, same states as enquiries
  status         TEXT NOT NULL DEFAULT 'new'
                 CHECK (status IN ('new', 'replied', 'won', 'lost', 'archived')),
  notes          TEXT NOT NULL DEFAULT '',
  follow_up_on   TEXT,

  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT NOT NULL DEFAULT (datetime('now')),
  ip_country     TEXT,
  user_agent     TEXT
);

CREATE INDEX IF NOT EXISTS idx_estimates_created_at ON estimates (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_estimates_status ON estimates (status, created_at DESC);

CREATE TRIGGER IF NOT EXISTS estimates_touch_updated_at
AFTER UPDATE ON estimates
FOR EACH ROW
BEGIN
  UPDATE estimates SET updated_at = datetime('now') WHERE id = NEW.id;
END;
