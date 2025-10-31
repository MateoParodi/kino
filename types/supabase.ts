export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      follows: {
        Row: {
          created_at: string | null
          followee_id: string
          follower_id: string
          status: Database["public"]["Enums"]["follow_status"] | null
        }
        Insert: {
          created_at?: string | null
          followee_id: string
          follower_id: string
          status?: Database["public"]["Enums"]["follow_status"] | null
        }
        Update: {
          created_at?: string | null
          followee_id?: string
          follower_id?: string
          status?: Database["public"]["Enums"]["follow_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "follows_followee_id_fkey"
            columns: ["followee_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follows_follower_id_fkey"
            columns: ["follower_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      platforms: {
        Row: {
          active: boolean | null
          icon_url: string | null
          id: number
          name: string
          slug: string
        }
        Insert: {
          active?: boolean | null
          icon_url?: string | null
          id?: number
          name: string
          slug: string
        }
        Update: {
          active?: boolean | null
          icon_url?: string | null
          id?: number
          name?: string
          slug?: string
        }
        Relationships: []
      }
      title_platforms: {
        Row: {
          link_url: string | null
          platform_id: number
          region: string
          tmdb_id: number
        }
        Insert: {
          link_url?: string | null
          platform_id: number
          region?: string
          tmdb_id: number
        }
        Update: {
          link_url?: string | null
          platform_id?: number
          region?: string
          tmdb_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "title_platforms_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "title_platforms_tmdb_id_fkey"
            columns: ["tmdb_id"]
            isOneToOne: false
            referencedRelation: "titles"
            referencedColumns: ["tmdb_id"]
          },
        ]
      }
      titles: {
        Row: {
          created_at: string | null
          imdb_id: string | null
          kind: Database["public"]["Enums"]["title_kind"]
          metadata: Json | null
          name: string
          poster_url: string | null
          tmdb_id: number
          year: number | null
        }
        Insert: {
          created_at?: string | null
          imdb_id?: string | null
          kind: Database["public"]["Enums"]["title_kind"]
          metadata?: Json | null
          name: string
          poster_url?: string | null
          tmdb_id: number
          year?: number | null
        }
        Update: {
          created_at?: string | null
          imdb_id?: string | null
          kind?: Database["public"]["Enums"]["title_kind"]
          metadata?: Json | null
          name?: string
          poster_url?: string | null
          tmdb_id?: number
          year?: number | null
        }
        Relationships: []
      }
      user_favorites: {
        Row: {
          created_at: string | null
          source: string | null
          tmdb_id: number
          user_id: string
        }
        Insert: {
          created_at?: string | null
          source?: string | null
          tmdb_id: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          source?: string | null
          tmdb_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_tmdb_id_fkey"
            columns: ["tmdb_id"]
            isOneToOne: false
            referencedRelation: "titles"
            referencedColumns: ["tmdb_id"]
          },
          {
            foreignKeyName: "user_favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_platforms: {
        Row: {
          created_at: string | null
          platform_id: number
          since_date: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          platform_id: number
          since_date?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          platform_id?: number
          since_date?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_platforms_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_platforms_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ratings: {
        Row: {
          created_at: string | null
          id: number
          is_private: boolean | null
          rated_at: string | null
          rating: number
          review: string | null
          source: string | null
          tagged_platform_id: number | null
          tmdb_id: number
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          is_private?: boolean | null
          rated_at?: string | null
          rating: number
          review?: string | null
          source?: string | null
          tagged_platform_id?: number | null
          tmdb_id: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: number
          is_private?: boolean | null
          rated_at?: string | null
          rating?: number
          review?: string | null
          source?: string | null
          tagged_platform_id?: number | null
          tmdb_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ratings_tagged_platform_id_fkey"
            columns: ["tagged_platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_ratings_tmdb_id_fkey"
            columns: ["tmdb_id"]
            isOneToOne: false
            referencedRelation: "titles"
            referencedColumns: ["tmdb_id"]
          },
          {
            foreignKeyName: "user_ratings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          display_name: string | null
          id: string
          locale: string | null
          onboarding_completed_at: string | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id: string
          locale?: string | null
          onboarding_completed_at?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string
          locale?: string | null
          onboarding_completed_at?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      mark_onboarding_complete: { Args: never; Returns: undefined }
    }
    Enums: {
      follow_status: "accepted" | "pending" | "blocked"
      title_kind: "movie" | "series" | "documentary"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      follow_status: ["accepted", "pending", "blocked"],
      title_kind: ["movie", "series", "documentary"],
    },
  },
} as const
