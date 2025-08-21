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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      article_tickers: {
        Row: {
          article_id: string
          ticker_id: string
        }
        Insert: {
          article_id: string
          ticker_id: string
        }
        Update: {
          article_id?: string
          ticker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_tickers_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_tickers_ticker_id_fkey"
            columns: ["ticker_id"]
            isOneToOne: false
            referencedRelation: "tickers"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          content_summary_en: string | null
          content_summary_th: string | null
          created_at: string | null
          embedding: string | null
          excerpt: string | null
          id: string
          lang: string | null
          published_at: string | null
          source_id: string | null
          title: string
          url: string
        }
        Insert: {
          content_summary_en?: string | null
          content_summary_th?: string | null
          created_at?: string | null
          embedding?: string | null
          excerpt?: string | null
          id?: string
          lang?: string | null
          published_at?: string | null
          source_id?: string | null
          title: string
          url: string
        }
        Update: {
          content_summary_en?: string | null
          content_summary_th?: string | null
          created_at?: string | null
          embedding?: string | null
          excerpt?: string | null
          id?: string
          lang?: string | null
          published_at?: string | null
          source_id?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_briefs: {
        Row: {
          brief_en: string | null
          brief_th: string | null
          created_at: string | null
          id: string
          run_date: string
        }
        Insert: {
          brief_en?: string | null
          brief_th?: string | null
          created_at?: string | null
          id?: string
          run_date: string
        }
        Update: {
          brief_en?: string | null
          brief_th?: string | null
          created_at?: string | null
          id?: string
          run_date?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          cause_detail_en: string | null
          cause_detail_th: string | null
          cause_title: string | null
          confidence: string | null
          created_at: string | null
          event_type: string | null
          id: string
          occurred_at: string | null
          sources: string[] | null
          ticker_id: string | null
          weight: number | null
        }
        Insert: {
          cause_detail_en?: string | null
          cause_detail_th?: string | null
          cause_title?: string | null
          confidence?: string | null
          created_at?: string | null
          event_type?: string | null
          id?: string
          occurred_at?: string | null
          sources?: string[] | null
          ticker_id?: string | null
          weight?: number | null
        }
        Update: {
          cause_detail_en?: string | null
          cause_detail_th?: string | null
          cause_title?: string | null
          confidence?: string | null
          created_at?: string | null
          event_type?: string | null
          id?: string
          occurred_at?: string | null
          sources?: string[] | null
          ticker_id?: string | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "events_ticker_id_fkey"
            columns: ["ticker_id"]
            isOneToOne: false
            referencedRelation: "tickers"
            referencedColumns: ["id"]
          },
        ]
      }
      qa_logs: {
        Row: {
          answer_en: string | null
          answer_th: string | null
          cited_article_ids: string[] | null
          created_at: string | null
          id: string
          question: string
        }
        Insert: {
          answer_en?: string | null
          answer_th?: string | null
          cited_article_ids?: string[] | null
          created_at?: string | null
          id?: string
          question: string
        }
        Update: {
          answer_en?: string | null
          answer_th?: string | null
          cited_article_ids?: string[] | null
          created_at?: string | null
          id?: string
          question?: string
        }
        Relationships: []
      }
      settings: {
        Row: {
          default_lang: string | null
          id: number
          watchlist: string[]
        }
        Insert: {
          default_lang?: string | null
          id?: number
          watchlist: string[]
        }
        Update: {
          default_lang?: string | null
          id?: number
          watchlist?: string[]
        }
        Relationships: []
      }
      sources: {
        Row: {
          base_url: string | null
          credibility: number | null
          id: string
          name: string
          rss_url: string | null
          type: string
        }
        Insert: {
          base_url?: string | null
          credibility?: number | null
          id?: string
          name: string
          rss_url?: string | null
          type: string
        }
        Update: {
          base_url?: string | null
          credibility?: number | null
          id?: string
          name?: string
          rss_url?: string | null
          type?: string
        }
        Relationships: []
      }
      tickers: {
        Row: {
          asset_class: string
          country: string | null
          created_at: string | null
          exchange: string | null
          id: string
          name: string | null
          symbol: string
        }
        Insert: {
          asset_class: string
          country?: string | null
          created_at?: string | null
          exchange?: string | null
          id?: string
          name?: string | null
          symbol: string
        }
        Update: {
          asset_class?: string
          country?: string | null
          created_at?: string | null
          exchange?: string | null
          id?: string
          name?: string | null
          symbol?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      binary_quantize: {
        Args: { "": string } | { "": unknown }
        Returns: unknown
      }
      halfvec_avg: {
        Args: { "": number[] }
        Returns: unknown
      }
      halfvec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      halfvec_send: {
        Args: { "": unknown }
        Returns: string
      }
      halfvec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      hnsw_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_sparsevec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnswhandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflat_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflat_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflathandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      l2_norm: {
        Args: { "": unknown } | { "": unknown }
        Returns: number
      }
      l2_normalize: {
        Args: { "": string } | { "": unknown } | { "": unknown }
        Returns: string
      }
      sparsevec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      sparsevec_send: {
        Args: { "": unknown }
        Returns: string
      }
      sparsevec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      vector_avg: {
        Args: { "": number[] }
        Returns: string
      }
      vector_dims: {
        Args: { "": string } | { "": unknown }
        Returns: number
      }
      vector_norm: {
        Args: { "": string }
        Returns: number
      }
      vector_out: {
        Args: { "": string }
        Returns: unknown
      }
      vector_send: {
        Args: { "": string }
        Returns: string
      }
      vector_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
