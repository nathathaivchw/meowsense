export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      cats: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          hunger: number;
          mood: number;
          energy: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          hunger?: number;
          mood?: number;
          energy?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          hunger?: number;
          mood?: number;
          energy?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      activity_logs: {
        Row: {
          id: string;
          cat_id: string;
          action: string;
          before_hunger: number;
          before_mood: number;
          before_energy: number;
          after_hunger: number;
          after_mood: number;
          after_energy: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          cat_id: string;
          action: string;
          before_hunger: number;
          before_mood: number;
          before_energy: number;
          after_hunger: number;
          after_mood: number;
          after_energy: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          cat_id?: string;
          action?: string;
          before_hunger?: number;
          before_mood?: number;
          before_energy?: number;
          after_hunger?: number;
          after_mood?: number;
          after_energy?: number;
          created_at?: string;
        };
      };
      chat_history: {
        Row: {
          id: string;
          cat_id: string;
          user_message: string;
          cat_response: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          cat_id: string;
          user_message: string;
          cat_response: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          cat_id?: string;
          user_message?: string;
          cat_response?: string;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
