CREATE INDEX idx_reports_location ON reports USING GIST (location);
CREATE INDEX idx_reports_status_type ON reports (status, type);
CREATE INDEX idx_reports_governorate ON reports (governorate_id);
CREATE INDEX idx_reports_created_at ON reports (created_at DESC);
CREATE INDEX idx_votes_report_id ON report_votes (report_id);
