CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  scope_type TEXT NOT NULL CHECK (scope_type IN ('match', 'club')),
  club_slug TEXT NOT NULL,
  fixture_id TEXT NOT NULL DEFAULT '',
  fixture_label TEXT NOT NULL DEFAULT '',
  unsubscribe_token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  unsubscribed_at TEXT,
  UNIQUE (email, scope_type, club_slug, fixture_id)
);

CREATE INDEX IF NOT EXISTS idx_subscribers_token ON subscribers (unsubscribe_token);
CREATE INDEX IF NOT EXISTS idx_subscribers_club ON subscribers (club_slug, scope_type);
