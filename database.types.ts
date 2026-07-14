export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          contact_name: string
          contact_phone: string
          created_at: string
          id: string
          pass_type_id: string
          program_id: string | null
          quantity: number
          status: string
          total_price: number | null
          unit_price: number
          user_id: string
        }
        Insert: {
          contact_name: string
          contact_phone: string
          created_at?: string
          id?: string
          pass_type_id: string
          program_id?: string | null
          quantity: number
          status?: string
          total_price?: number | null
          unit_price: number
          user_id: string
        }
        Update: {
          contact_name?: string
          contact_phone?: string
          created_at?: string
          id?: string
          pass_type_id?: string
          program_id?: string | null
          quantity?: number
          status?: string
          total_price?: number | null
          unit_price?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_pass_type_id_fkey"
            columns: ["pass_type_id"]
            isOneToOne: false
            referencedRelation: "pass_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      pass_types: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_featured: boolean
          name: string
          price: number
          sort_order: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean
          name: string
          price: number
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean
          name?: string
          price?: number
          sort_order?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      program_clicks: {
        Row: {
          created_at: string
          id: string
          program_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          program_id: string
        }
        Update: {
          created_at?: string
          id?: string
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_clicks_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          created_at: string
          description: string
          end_date: string
          end_time: string
          id: string
          name: string
          slug: string
          sort_order: number
          start_date: string
          start_time: string
          type: string
          venue: string
        }
        Insert: {
          created_at?: string
          description: string
          end_date: string
          end_time: string
          id?: string
          name: string
          slug: string
          sort_order?: number
          start_date: string
          start_time: string
          type: string
          venue?: string
        }
        Update: {
          created_at?: string
          description?: string
          end_date?: string
          end_time?: string
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          start_date?: string
          start_time?: string
          type?: string
          venue?: string
        }
        Relationships: []
      }
    }
    Views: {
      program_click_counts: {
        Row: {
          click_count: number | null
          name: string | null
          program_id: string | null
          slug: string | null
          sort_order: number | null
          type: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
