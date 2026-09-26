ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reporter_reputation ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_active_reports" ON reports FOR SELECT USING (status IN ('active', 'resolved'));
CREATE POLICY "public_insert_reports" ON reports FOR INSERT WITH CHECK (status = 'active');
CREATE POLICY "admin_update_reports" ON reports FOR UPDATE USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));
CREATE POLICY "public_insert_votes" ON report_votes FOR INSERT WITH CHECK (true);
CREATE POLICY "public_read_votes" ON report_votes FOR SELECT USING (true);
CREATE POLICY "public_read_reputation" ON reporter_reputation FOR SELECT USING (true);
CREATE POLICY "admin_read_own_profile" ON admin_profiles FOR SELECT USING (auth.uid() = id OR EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role = 'super_admin'));
CREATE POLICY "public_read_announcements" ON announcements FOR SELECT USING (expires_at IS NULL OR expires_at > now());
CREATE POLICY "admin_insert_announcements" ON announcements FOR INSERT WITH CHECK (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));
