export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      lecturers: {
        Row: {
          id: string
          rfid_tag: string
          name: string
          title: string
          status: 'in_room' | 'temporarily_out' | 'gone_home' | 'not_in_room'
          last_activity: string
          created_at: string
        }
        Insert: {
          id?: string
          rfid_tag: string
          name: string
          title?: string
          status?: 'in_room' | 'temporarily_out' | 'not_in_room'
          last_activity?: string
          created_at?: string
        }
        Update: {
          id?: string
          rfid_tag?: string
          name?: string
          title?: string
          status?: 'in_room' | 'temporarily_out' | 'not_in_room'
          last_activity?: string
          created_at?: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          lecturer_id: string | null
          lecturer_name: string
          action: 'entry' | 'exit' | 'temp_out' | 'student_entry'
          method: 'rfid_outside' | 'rfid_inside' | 'button'
          timestamp: string
          created_at: string
        }
        Insert: {
          id?: string
          lecturer_id?: string | null
          lecturer_name: string
          action: 'entry' | 'exit' | 'temp_out' | 'student_entry'
          method: 'rfid_outside' | 'rfid_inside' | 'button'
          timestamp?: string
          created_at?: string
        }
        Update: {
          id?: string
          lecturer_id?: string | null
          lecturer_name?: string
          action?: 'entry' | 'exit' | 'temp_out' | 'student_entry'
          method?: 'rfid_outside' | 'rfid_inside' | 'button'
          timestamp?: string
          created_at?: string
        }
      }
    }
  }
}
