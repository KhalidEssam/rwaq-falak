-- Apply as the database owner after creating the limited rwaq_cms_app login.
CREATE SCHEMA cms;
REVOKE ALL ON SCHEMA cms FROM PUBLIC;

CREATE TABLE cms.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (length(btrim(title)) BETWEEN 1 AND 160),
  body text NOT NULL CHECK (length(btrim(body)) BETWEEN 1 AND 20000),
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_title text,
  published_body text,
  published_at timestamptz,
  CHECK (num_nonnulls(published_title, published_body, published_at) IN (0, 3))
);

CREATE INDEX posts_published ON cms.posts (published_at DESC) WHERE published_at IS NOT NULL;
GRANT USAGE ON SCHEMA cms TO rwaq_cms_app;
GRANT SELECT, INSERT, UPDATE ON cms.posts TO rwaq_cms_app;
