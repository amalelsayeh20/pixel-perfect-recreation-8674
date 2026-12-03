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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      company_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
          verified?: boolean
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
          verified?: boolean
        }
        Relationships: []
      }
      conversation_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          escalation: Json | null
          id: string
          role: string
          sources: NonNullable<Json>
          ticket_draft: Json | null
          ticket_id: string | null
          tool_events: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          escalation?: Json | null
          id?: string
          role: string
          sources?: NonNullable<Json>
          ticket_draft?: Json | null
          ticket_id?: string | null
          tool_events?: NonNullable<Json>
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          escalation?: Json | null
          id?: string
          role?: string
          sources?: NonNullable<Json>
          ticket_draft?: Json | null
          ticket_id?: string | null
          tool_events?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnostic_records: {
        Row: {
          conversation_id: string | null
          created_at: string
          data_source: string
          id: string
          snapshot: NonNullable<Json>
          summary: string
          tool: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          data_source: string
          id?: string
          snapshot?: NonNullable<Json>
          summary: string
          tool: string
          user_id: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          data_source?: string
          id?: string
          snapshot?: NonNullable<Json>
          summary?: string
          tool?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnostic_records_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnostic_records_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_chunks: {
        Row: {
          chunk_index: number
          content: string
          document_id: string
          embedding: string
          id: string
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          content: string
          document_id: string
          embedding: string
          id?: string
        }
        Update: {
          chunk_index?: number
          content?: string
          document_id?: string
          embedding?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_chunks_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_documents: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_starter: boolean
          slug: string
          source_label: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          is_starter?: boolean
          slug: string
          source_label: string
          title: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_starter?: boolean
          slug?: string
          source_label?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_status: string
          contact_email: string | null
          created_at: string
          customer_no: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_status?: string
          contact_email?: string | null
          created_at?: string
          customer_no?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          account_status?: string
          contact_email?: string | null
          created_at?: string
          customer_no?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      service_lines: {
        Row: {
          area_detail: string
          area_eta: string | null
          area_status: string
          capped_speed_mbps: number
          connection_type: string
          data_source: string
          download_mbps: number
          fault_detail: string | null
          id: string
          latency_ms: number | null
          line_status: string
          measured_at: string
          packet_loss_pct: number | null
          plan_name: string
          plan_speed_mbps: number
          quota_remaining_gb: number
          quota_renews_on: string
          quota_total_gb: number
          region: string
          router_model: string
          router_status: string
          scenario: string | null
          session_info: string
          speed_capped: boolean
          upload_mbps: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_detail?: string
          area_eta?: string | null
          area_status?: string
          capped_speed_mbps: number
          connection_type: string
          data_source?: string
          download_mbps?: number
          fault_detail?: string | null
          id?: string
          latency_ms?: number | null
          line_status: string
          measured_at?: string
          packet_loss_pct?: number | null
          plan_name: string
          plan_speed_mbps: number
          quota_remaining_gb: number
          quota_renews_on: string
          quota_total_gb: number
          region: string
          router_model: string
          router_status: string
          scenario?: string | null
          session_info: string
          speed_capped?: boolean
          upload_mbps?: number
          user_id: string
        }
        Update: {
          area_detail?: string
          area_eta?: string | null
          area_status?: string
          capped_speed_mbps?: number
          connection_type?: string
          data_source?: string
          download_mbps?: number
          fault_detail?: string | null
          id?: string
          latency_ms?: number | null
          line_status?: string
          measured_at?: string
          packet_loss_pct?: number | null
          plan_name?: string
          plan_speed_mbps?: number
          quota_remaining_gb?: number
          quota_renews_on?: string
          quota_total_gb?: number
          region?: string
          router_model?: string
          router_status?: string
          scenario?: string | null
          session_info?: string
          speed_capped?: boolean
          upload_mbps?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_lines_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          ai_summary: string | null
          category: string
          conversation_id: string | null
          created_at: string
          description: string
          escalation_reason: string
          evidence: NonNullable<Json>
          id: string
          idempotency_key: string
          original_message: string | null
          priority: string
          reference: string
          status: string
          steps_attempted: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          category: string
          conversation_id?: string | null
          created_at?: string
          description: string
          escalation_reason: string
          evidence?: NonNullable<Json>
          id?: string
          idempotency_key: string
          original_message?: string | null
          priority: string
          reference?: string
          status?: string
          steps_attempted?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_summary?: string | null
          category?: string
          conversation_id?: string | null
          created_at?: string
          description?: string
          escalation_reason?: string
          evidence?: NonNullable<Json>
          id?: string
          idempotency_key?: string
          original_message?: string | null
          priority?: string
          reference?: string
          status?: string
          steps_attempted?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      match_knowledge_chunks: {
        Args: { match_count?: number; query_embedding: string }
        Returns: {
          category: string
          chunk_id: string
          content: string
          document_id: string
          is_starter: boolean
          similarity: number
          source_label: string
          title: string
        }[]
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
