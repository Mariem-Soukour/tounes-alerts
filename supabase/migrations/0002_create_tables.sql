CREATE TABLE governorates (
  id SERIAL PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL,
  boundary GEOGRAPHY(POLYGON, 4326)
);

CREATE TABLE municipalities (
  id SERIAL PRIMARY KEY,
  governorate_id INT REFERENCES governorates(id),
  name_ar TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL
);

CREATE TYPE report_type AS ENUM ('water_outage', 'electricity_outage', 'flooded_road');
CREATE TYPE report_status AS ENUM ('active', 'pending_review', 'resolved', 'expired', 'removed');

CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type report_type NOT NULL,
  status report_status NOT NULL DEFAULT 'active',
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  governorate_id INT REFERENCES governorates(id),
  municipality_id INT REFERENCES municipalities(id),
  description TEXT,
  photo_url TEXT,
  reporter_session_id TEXT NOT NULL,
  reporter_ip_hash TEXT NOT NULL,
  confirmation_count INT NOT NULL DEFAULT 1,
  resolution_count INT NOT NULL DEFAULT 0,
  trust_score NUMERIC NOT NULL DEFAULT 1.0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '24 hours')
);

CREATE TABLE report_votes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  report_id UUID REFERENCES reports(id) ON DELETE CASCADE,
  voter_session_id TEXT NOT NULL,
  vote_type SMALLINT NOT NULL CHECK (vote_type IN (1, -1)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (report_id, voter_session_id)
);

CREATE TABLE reporter_reputation (
  session_id TEXT PRIMARY KEY,
  accurate_reports INT NOT NULL DEFAULT 0,
  flagged_reports INT NOT NULL DEFAULT 0,
  trust_multiplier NUMERIC NOT NULL DEFAULT 1.0,
  last_report_at TIMESTAMPTZ
);

CREATE TABLE admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'moderator' CHECK (role IN ('moderator', 'super_admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
  governorate_ids INT[] NOT NULL,
  created_by UUID REFERENCES admin_profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ
);
