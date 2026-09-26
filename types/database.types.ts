export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      reports: {
        Row: {
          id: string;
          type: "water_outage" | "electricity_outage" | "flooded_road";
          status: "active" | "pending_review" | "resolved" | "expired" | "removed";
          location: unknown;
          description: string | null;
          reporter_session_id: string;
          reporter_ip_hash: string;
          created_at: string;
          updated_at: string;
          expires_at: string;
          confirmation_count: number;
          resolution_count: number;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
      };
    };
  };
};
