-- Short, silent H.264 clips only. The Worker can read clips but cannot replace them.
CREATE TABLE cms.project_demos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES cms.posts(id),
  video bytea NOT NULL CHECK (octet_length(video) BETWEEN 32 AND 2097152)
);

GRANT SELECT ON cms.project_demos TO rwaq_cms_app;
