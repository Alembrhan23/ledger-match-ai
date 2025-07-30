// src/lib/types/supabase.ts

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      sales_reports: {
        Row: {
          id: string;
          business_id: string;
          file_url: string;
          uploaded_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          file_url: string;
          uploaded_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          file_url?: string;
          uploaded_at?: string;
        };
      };

      businesses: {
  Row: {
    id: string;
    user_id: string;
    name: string;
    ein: string | null;
    city: string | null;
    created_at: string;
  };
  Insert: {
    id?: string;
    user_id: string;
    name: string;
    ein?: string | null;
    city?: string | null;
    created_at?: string;
  };
  Update: {
    id?: string;
    user_id?: string;
    name?: string;
    ein?: string | null;
    city?: string | null;
    created_at?: string;
  };
};

tax_returns: {
        Row: {
          id: string;
          business_id: string;
          month: string;
          period_end: string;
          storage_url: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          month: string;
          period_end: string;
          storage_url: string;
          created_at?: string;
        };
        // Update: Partial<Insert>;
      };

      // Repeat similar for receipts, bank_statements, etc.
        // ✅ Add this block
      profiles: {
        Row: {
          id: string
          full_name: string | null
          company_name: string | null
          role: string | null
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          company_name?: string | null
          role?: string | null
          created_at?: string
        }
        Update: {
          full_name?: string | null
          company_name?: string | null
          role?: string | null
          created_at?: string
        }
      }
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
