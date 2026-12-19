-- Run once in a transaction. Keep gallery changes separate from editorial revisions.
LOCK TABLE cms.posts IN SHARE ROW EXCLUSIVE MODE;

CREATE TABLE cms.portfolio_layout (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  projects uuid[] NOT NULL,
  feature_first boolean NOT NULL DEFAULT false,
  version integer NOT NULL DEFAULT 1
);

INSERT INTO cms.portfolio_layout (projects)
SELECT ARRAY(SELECT id FROM cms.posts WHERE kind='portfolio'
             ORDER BY published_at DESC NULLS LAST, updated_at DESC, id);

CREATE FUNCTION cms.append_project() RETURNS trigger LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
  UPDATE cms.portfolio_layout SET projects = array_append(projects, NEW.id), version = version + 1;
  RETURN NEW;
END;
$$;

CREATE TRIGGER append_project AFTER INSERT ON cms.posts FOR EACH ROW
  WHEN (NEW.kind = 'portfolio') EXECUTE FUNCTION cms.append_project();

GRANT SELECT, UPDATE (projects, feature_first, version) ON cms.portfolio_layout TO rwaq_cms_app;
