CREATE OR REPLACE FUNCTION find_nearby_duplicate(p_location GEOGRAPHY, p_type report_type, p_radius_meters INT DEFAULT 100, p_time_window INTERVAL DEFAULT '2 hours') RETURNS UUID AS $$
  SELECT id FROM reports
  WHERE type = p_type
    AND status = 'active'
    AND ST_DWithin(location, p_location, p_radius_meters)
    AND created_at > (now() - p_time_window)
  ORDER BY created_at DESC
  LIMIT 1;
$$ LANGUAGE sql STABLE;

CREATE OR REPLACE FUNCTION get_reports_in_viewport(min_lng FLOAT, min_lat FLOAT, max_lng FLOAT, max_lat FLOAT) RETURNS SETOF reports AS $$
  SELECT * FROM reports
  WHERE status = 'active'
    AND location && ST_MakeEnvelope(min_lng, min_lat, max_lng, max_lat, 4326)::geography
  ORDER BY created_at DESC;
$$ LANGUAGE sql STABLE;

CREATE OR REPLACE FUNCTION handle_new_vote() RETURNS TRIGGER AS $$
BEGIN
  IF NEW.vote_type = 1 THEN
    UPDATE reports SET confirmation_count = confirmation_count + 1, updated_at = now() WHERE id = NEW.report_id;
  ELSE
    UPDATE reports SET resolution_count = resolution_count + 1, updated_at = now() WHERE id = NEW.report_id;
    UPDATE reports SET status = 'resolved' WHERE id = NEW.report_id AND resolution_count > (confirmation_count + 3);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_vote_insert AFTER INSERT ON report_votes FOR EACH ROW EXECUTE FUNCTION handle_new_vote();

SELECT cron.schedule('expire-stale-reports', '*/15 * * * *', $$UPDATE reports SET status = 'expired' WHERE status = 'active' AND expires_at < now()$$);
