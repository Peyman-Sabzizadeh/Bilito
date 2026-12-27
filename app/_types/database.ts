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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      airlines: {
        Row: {
          country_code: string | null
          iata_code: string | null
          icao_code: string | null
          id: number
          logo_url: string | null
          name: string
          name_en: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          iata_code?: string | null
          icao_code?: string | null
          id?: number
          logo_url?: string | null
          name: string
          name_en: string
        }
        Update: {
          country_code?: string | null
          iata_code?: string | null
          icao_code?: string | null
          id?: number
          logo_url?: string | null
          name?: string
          name_en?: string
        }
        Relationships: []
      }
      airports: {
        Row: {
          city_id: number
          iata_code: string
          icao_code: string | null
          id: number
          name: string
          name_en: string
        }
        ComputedFields: never
        Insert: {
          city_id: number
          iata_code: string
          icao_code?: string | null
          id?: number
          name: string
          name_en: string
        }
        Update: {
          city_id?: number
          iata_code?: string
          icao_code?: string | null
          id?: number
          name?: string
          name_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "airports_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          adult_count: number
          adult_price_toman: number
          booking_number: string
          booking_status: string
          cancelled_at: string | null
          child_count: number
          child_price_toman: number
          created_at: string
          expires_at: string
          id: string
          infant_count: number
          infant_price_toman: number
          outbound_adult_price_toman: number
          outbound_child_price_toman: number
          outbound_flight_id: number
          outbound_infant_price_toman: number
          payment_status: string
          return_adult_price_toman: number | null
          return_child_price_toman: number | null
          return_flight_id: number | null
          return_infant_price_toman: number | null
          ticket_status: string
          total_price_toman: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adult_count?: number
          adult_price_toman?: number
          booking_number?: string
          booking_status?: string
          cancelled_at?: string | null
          child_count?: number
          child_price_toman?: number
          created_at?: string
          expires_at?: string
          id?: string
          infant_count?: number
          infant_price_toman?: number
          outbound_adult_price_toman?: number
          outbound_child_price_toman?: number
          outbound_flight_id: number
          outbound_infant_price_toman?: number
          payment_status?: string
          return_adult_price_toman?: number | null
          return_child_price_toman?: number | null
          return_flight_id?: number | null
          return_infant_price_toman?: number | null
          ticket_status?: string
          total_price_toman: number
          user_id: string
        }
        Update: {
          adult_count?: number
          adult_price_toman?: number
          booking_number?: string
          booking_status?: string
          cancelled_at?: string | null
          child_count?: number
          child_price_toman?: number
          created_at?: string
          expires_at?: string
          id?: string
          infant_count?: number
          infant_price_toman?: number
          outbound_adult_price_toman?: number
          outbound_child_price_toman?: number
          outbound_flight_id?: number
          outbound_infant_price_toman?: number
          payment_status?: string
          return_adult_price_toman?: number | null
          return_child_price_toman?: number | null
          return_flight_id?: number | null
          return_infant_price_toman?: number | null
          ticket_status?: string
          total_price_toman?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_outbound_flight_id_fkey"
            columns: ["outbound_flight_id"]
            isOneToOne: false
            referencedRelation: "flights"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_return_flight_id_fkey"
            columns: ["return_flight_id"]
            isOneToOne: false
            referencedRelation: "flights"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cabin_classes: {
        Row: {
          class: string
          class_en: string
          value: Database["public"]["Enums"]["cabin_class_value"]
        }
        ComputedFields: never
        Insert: {
          class: string
          class_en: string
          value: Database["public"]["Enums"]["cabin_class_value"]
        }
        Update: {
          class?: string
          class_en?: string
          value?: Database["public"]["Enums"]["cabin_class_value"]
        }
        Relationships: []
      }
      cities: {
        Row: {
          country: string
          country_code: string
          country_en: string
          id: number
          name: string
          name_en: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          country_code?: string
          country_en?: string
          id?: number
          name: string
          name_en: string
          slug: string
        }
        Update: {
          country?: string
          country_code?: string
          country_en?: string
          id?: number
          name?: string
          name_en?: string
          slug?: string
        }
        Relationships: []
      }
      flight_schedules: {
        Row: {
          adult_price_toman: number
          aircraft_type: string | null
          airline_id: number
          arrival_time: string
          available_seats: number
          baggage_kg: number
          cabin_class: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman: number
          created_at: string
          days_of_week: number[]
          departure_time: string
          destination_airport_id: number
          duration_minutes: number
          flight_code: string
          id: number
          infant_price_toman: number
          is_active: boolean
          is_international: boolean
          origin_airport_id: number
          trip_type: string
        }
        ComputedFields: never
        Insert: {
          adult_price_toman: number
          aircraft_type?: string | null
          airline_id: number
          arrival_time: string
          available_seats?: number
          baggage_kg?: number
          cabin_class: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman: number
          created_at?: string
          days_of_week?: number[]
          departure_time: string
          destination_airport_id: number
          duration_minutes: number
          flight_code: string
          id?: number
          infant_price_toman?: number
          is_active?: boolean
          is_international?: boolean
          origin_airport_id: number
          trip_type?: string
        }
        Update: {
          adult_price_toman?: number
          aircraft_type?: string | null
          airline_id?: number
          arrival_time?: string
          available_seats?: number
          baggage_kg?: number
          cabin_class?: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman?: number
          created_at?: string
          days_of_week?: number[]
          departure_time?: string
          destination_airport_id?: number
          duration_minutes?: number
          flight_code?: string
          id?: number
          infant_price_toman?: number
          is_active?: boolean
          is_international?: boolean
          origin_airport_id?: number
          trip_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "flight_schedules_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flight_schedules_cabin_class_fkey"
            columns: ["cabin_class"]
            isOneToOne: false
            referencedRelation: "cabin_classes"
            referencedColumns: ["value"]
          },
          {
            foreignKeyName: "flight_schedules_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flight_schedules_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["id"]
          },
        ]
      }
      flight_stops: {
        Row: {
          airport_id: number
          arrival_time: string | null
          departure_time: string | null
          flight_id: number
          id: number
          stop_duration_minutes: number | null
          stop_order: number
        }
        ComputedFields: never
        Insert: {
          airport_id: number
          arrival_time?: string | null
          departure_time?: string | null
          flight_id: number
          id?: number
          stop_duration_minutes?: number | null
          stop_order: number
        }
        Update: {
          airport_id?: number
          arrival_time?: string | null
          departure_time?: string | null
          flight_id?: number
          id?: number
          stop_duration_minutes?: number | null
          stop_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "flight_stops_airport_id_fkey"
            columns: ["airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flight_stops_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights"
            referencedColumns: ["id"]
          },
        ]
      }
      flights: {
        Row: {
          adult_price_toman: number
          aircraft_type: string | null
          airline_id: number
          arrival_time: string
          available_seats: number
          baggage_kg: number
          cabin_class: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman: number
          created_at: string
          departure_time: string
          destination_airport_id: number
          duration_minutes: number
          flight_code: string
          flight_date: string
          id: number
          infant_price_toman: number
          is_international: boolean
          origin_airport_id: number
          status: string
          total_seats: number
          trip_type: string
        }
        ComputedFields: never
        Insert: {
          adult_price_toman: number
          aircraft_type?: string | null
          airline_id: number
          arrival_time: string
          available_seats?: number
          baggage_kg?: number
          cabin_class: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman: number
          created_at?: string
          departure_time: string
          destination_airport_id: number
          duration_minutes: number
          flight_code: string
          flight_date: string
          id?: number
          infant_price_toman?: number
          is_international?: boolean
          origin_airport_id: number
          status?: string
          total_seats?: number
          trip_type?: string
        }
        Update: {
          adult_price_toman?: number
          aircraft_type?: string | null
          airline_id?: number
          arrival_time?: string
          available_seats?: number
          baggage_kg?: number
          cabin_class?: Database["public"]["Enums"]["cabin_class_value"]
          child_price_toman?: number
          created_at?: string
          departure_time?: string
          destination_airport_id?: number
          duration_minutes?: number
          flight_code?: string
          flight_date?: string
          id?: number
          infant_price_toman?: number
          is_international?: boolean
          origin_airport_id?: number
          status?: string
          total_seats?: number
          trip_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "flights_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flights_cabin_class_fkey"
            columns: ["cabin_class"]
            isOneToOne: false
            referencedRelation: "cabin_classes"
            referencedColumns: ["value"]
          },
          {
            foreignKeyName: "flights_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flights_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_companies: {
        Row: {
          id: number
          logo_url: string | null
          name: string
          name_en: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          logo_url?: string | null
          name: string
          name_en?: string | null
        }
        Update: {
          id?: number
          logo_url?: string | null
          name?: string
          name_en?: string | null
        }
        Relationships: []
      }
      insurance_reservations: {
        Row: {
          adult_count: number
          child_count: number
          created_at: string
          destination: string
          end_date: string
          id: string
          insurance_id: number
          payment_status: string
          policy_number: string | null
          start_date: string
          status: string
          total_price_toman: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adult_count?: number
          child_count?: number
          created_at?: string
          destination: string
          end_date: string
          id?: string
          insurance_id: number
          payment_status?: string
          policy_number?: string | null
          start_date: string
          status?: string
          total_price_toman: number
          user_id: string
        }
        Update: {
          adult_count?: number
          child_count?: number
          created_at?: string
          destination?: string
          end_date?: string
          id?: string
          insurance_id?: number
          payment_status?: string
          policy_number?: string | null
          start_date?: string
          status?: string
          total_price_toman?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_reservations_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insurance_reservations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_tags: {
        Row: {
          insurance_id: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          insurance_id: number
          tag_id: number
        }
        Update: {
          insurance_id?: number
          tag_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "insurance_tags_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insurance_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      insurances: {
        Row: {
          adult_price_toman: number
          child_price_toman: number
          company_id: number
          coverage_limit_toman: number
          description: string | null
          id: number
          is_active: boolean
          title: string
          title_en: string | null
        }
        ComputedFields: never
        Insert: {
          adult_price_toman: number
          child_price_toman: number
          company_id: number
          coverage_limit_toman: number
          description?: string | null
          id?: number
          is_active?: boolean
          title: string
          title_en?: string | null
        }
        Update: {
          adult_price_toman?: number
          child_price_toman?: number
          company_id?: number
          coverage_limit_toman?: number
          description?: string | null
          id?: number
          is_active?: boolean
          title?: string
          title_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "insurances_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "insurance_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      passengers: {
        Row: {
          birth_date: string
          booking_id: string
          created_at: string
          first_name: string
          first_name_en: string | null
          gender: string | null
          id: string
          last_name: string
          last_name_en: string | null
          national_id: string | null
          nationality: string
          passenger_type: string
          passport_expiry: string | null
          passport_number: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date: string
          booking_id: string
          created_at?: string
          first_name: string
          first_name_en?: string | null
          gender?: string | null
          id?: string
          last_name: string
          last_name_en?: string | null
          national_id?: string | null
          nationality?: string
          passenger_type: string
          passport_expiry?: string | null
          passport_number?: string | null
        }
        Update: {
          birth_date?: string
          booking_id?: string
          created_at?: string
          first_name?: string
          first_name_en?: string | null
          gender?: string | null
          id?: string
          last_name?: string
          last_name_en?: string | null
          national_id?: string | null
          nationality?: string
          passenger_type?: string
          passport_expiry?: string | null
          passport_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "passengers_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_toman: number
          booking_id: string
          created_at: string
          id: string
          method: string
          paid_at: string | null
          status: string
          transaction_reference: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_toman: number
          booking_id: string
          created_at?: string
          id?: string
          method: string
          paid_at?: string | null
          status?: string
          transaction_reference?: string
          user_id: string
        }
        Update: {
          amount_toman?: number
          booking_id?: string
          created_at?: string
          id?: string
          method?: string
          paid_at?: string | null
          status?: string
          transaction_reference?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          gender: Database["public"]["Enums"]["profile_gender"]
          id: string
          name: string
          national_id: string
          phone: string
          username: string
          wallet_balance_toman: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gender: Database["public"]["Enums"]["profile_gender"]
          id: string
          name: string
          national_id: string
          phone: string
          username: string
          wallet_balance_toman?: number
        }
        Update: {
          created_at?: string
          gender?: Database["public"]["Enums"]["profile_gender"]
          id?: string
          name?: string
          national_id?: string
          phone?: string
          username?: string
          wallet_balance_toman?: number
        }
        Relationships: []
      }
      search_history: {
        Row: {
          created_at: string
          flight_type: Database["public"]["Enums"]["flight_type"]
          from_city: string
          id: string
          to_city: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          flight_type: Database["public"]["Enums"]["flight_type"]
          from_city: string
          id?: string
          to_city: string
          user_id: string
        }
        Update: {
          created_at?: string
          flight_type?: Database["public"]["Enums"]["flight_type"]
          from_city?: string
          id?: string
          to_city?: string
          user_id?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          subject: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          subject: string
          user_id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          subject?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          id: number
          title: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          title: string
        }
        Update: {
          id?: number
          title?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount_toman: number
          created_at: string
          description: string | null
          id: string
          related_payment_id: string | null
          status: string
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_toman: number
          created_at?: string
          description?: string | null
          id?: string
          related_payment_id?: string | null
          status?: string
          transaction_type: string
          user_id: string
        }
        Update: {
          amount_toman?: number
          created_at?: string
          description?: string | null
          id?: string
          related_payment_id?: string | null
          status?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_related_payment_id_fkey"
            columns: ["related_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_user_id_fkey"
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
      cancel_pending_booking: {
        Args: { p_booking_id: string }
        Returns: boolean
      }
      complete_past_flights: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      create_booking: {
        Args: {
          p_adult_count?: number
          p_child_count?: number
          p_infant_count?: number
          p_outbound_flight_id: number
          p_return_flight_id?: number
        }
        Returns: string
      }
      expire_pending_bookings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      generate_flights_from_schedules: {
        Args: { p_days_ahead?: number }
        Returns: number
      }
      increase_wallet_balance: { Args: { amount: number }; Returns: number }
    }
    Enums: {
      cabin_class_value:
        | "economy"
        | "premium-economy"
        | "comfort"
        | "business"
        | "premium-business"
        | "first"
        | "premium-first"
      flight_type: "domestic" | "international"
      profile_gender: "male" | "female"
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
    Enums: {
      cabin_class_value: [
        "economy",
        "premium-economy",
        "comfort",
        "business",
        "premium-business",
        "first",
        "premium-first",
      ],
      flight_type: ["domestic", "international"],
      profile_gender: ["male", "female"],
    },
  },
} as const
