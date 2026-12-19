-- Apply once as owner in a single transaction. Separate statements with blank lines.
ALTER TABLE cms.posts
  ADD COLUMN kind text NOT NULL DEFAULT 'updates' CHECK (kind IN ('updates','blog','portfolio')),
  ADD COLUMN slug text,
  ADD COLUMN draft jsonb NOT NULL DEFAULT '{}',
  ADD COLUMN published jsonb,
  ADD COLUMN event text NOT NULL DEFAULT 'save' CHECK (event IN ('save','publish','withdraw','restore'));

UPDATE cms.posts SET slug = id::text, published = CASE WHEN published_at IS NOT NULL THEN '{}'::jsonb END;

ALTER TABLE cms.posts ALTER COLUMN slug SET NOT NULL, ALTER COLUMN slug SET DEFAULT gen_random_uuid()::text,
  ADD CONSTRAINT studio_unique_slug UNIQUE (kind, slug);

CREATE TABLE cms.media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alt text NOT NULL CHECK (length(alt) BETWEEN 1 AND 180),
  image bytea NOT NULL CHECK (octet_length(image) BETWEEN 20 AND 786432),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE cms.history (
  post_id uuid REFERENCES cms.posts(id),
  revision integer NOT NULL,
  event text NOT NULL,
  title text NOT NULL,
  body text NOT NULL,
  draft jsonb NOT NULL,
  created_at timestamptz NOT NULL,
  PRIMARY KEY (post_id, revision)
);

INSERT INTO cms.history SELECT id,revision,'import',title,body,draft,updated_at FROM cms.posts;

CREATE FUNCTION cms.record_revision() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog AS $$
BEGIN
  INSERT INTO cms.history VALUES (NEW.id, NEW.revision, NEW.event, NEW.title, NEW.body, NEW.draft, NEW.updated_at);
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION cms.record_revision() FROM PUBLIC;

CREATE TRIGGER record_revision AFTER INSERT OR UPDATE ON cms.posts FOR EACH ROW EXECUTE FUNCTION cms.record_revision();

GRANT SELECT ON cms.history TO rwaq_cms_app;

GRANT SELECT, INSERT ON cms.media TO rwaq_cms_app;
