// Hand-written subset of the Supabase schema. Generated bindings would be more
// thorough, but this is enough for the queries this app makes.

export type SiteContentRow = {
  key: string;
  value: string;
  updated_at: string;
  updated_by: string | null;
};

export type MediaRow = {
  key: string;
  url: string;
  alt: string;
  storage_path: string | null;
  updated_at: string;
};

export type RetreatRow = {
  id: string;
  name: string;
  dates: string;
  duration: string;
  focus: string;
  spots: number;
  total: number;
  display_order: number;
};

export type ProfileRow = {
  id: string;
  email: string;
  role: "admin" | "viewer";
  created_at: string;
};

export type BookingRow = {
  id: string;
  name: string;
  email: string;
  check_in: string;
  check_out: string;
  guests: number;
  message: string | null;
  status: "new" | "reviewing" | "confirmed" | "declined";
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      site_content: {
        Row: SiteContentRow;
        Insert: {
          key: string;
          value: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          key?: string;
          value?: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      media: {
        Row: MediaRow;
        Insert: {
          key: string;
          url: string;
          alt?: string;
          storage_path?: string | null;
          updated_at?: string;
        };
        Update: {
          key?: string;
          url?: string;
          alt?: string;
          storage_path?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      retreats: {
        Row: RetreatRow;
        Insert: {
          id?: string;
          name: string;
          dates: string;
          duration: string;
          focus: string;
          spots?: number;
          total?: number;
          display_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          dates?: string;
          duration?: string;
          focus?: string;
          spots?: number;
          total?: number;
          display_order?: number;
        };
        Relationships: [];
      };
      profiles: {
        Row: ProfileRow;
        Insert: {
          id: string;
          email: string;
          role?: "admin" | "viewer";
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: "admin" | "viewer";
          created_at?: string;
        };
        Relationships: [];
      };
      bookings: {
        Row: BookingRow;
        Insert: {
          id?: string;
          name: string;
          email: string;
          check_in: string;
          check_out: string;
          guests?: number;
          message?: string | null;
          status?: "new" | "reviewing" | "confirmed" | "declined";
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          check_in?: string;
          check_out?: string;
          guests?: number;
          message?: string | null;
          status?: "new" | "reviewing" | "confirmed" | "declined";
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
