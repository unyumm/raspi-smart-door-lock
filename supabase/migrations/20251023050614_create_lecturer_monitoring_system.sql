/*
  # Smart Door Lock and Lecturer Presence Monitoring System

  ## Overview
  Database schema for tracking lecturer presence in the Electrical Engineering Department
  at University of Riau. System monitors entry/exit via RFID and buttons on Raspberry Pi.

  ## 1. New Tables

  ### `lecturers`
  Stores information about all lecturers in the department
  - `id` (uuid, primary key) - Unique identifier for each lecturer
  - `rfid_tag` (text, unique) - RFID tag identifier for authentication
  - `name` (text) - Full name of the lecturer
  - `title` (text) - Academic title (e.g., Dr., Prof.)
  - `status` (text) - Current status: 'in_room', 'temporarily_out', 'not_in_room'
  - `last_activity` (timestamptz) - Timestamp of last status change
  - `created_at` (timestamptz) - Record creation timestamp

  ### `activity_logs`
  Records all entry/exit activities and door access events
  - `id` (uuid, primary key) - Unique identifier for each activity
  - `lecturer_id` (uuid, foreign key) - Reference to lecturers table
  - `lecturer_name` (text) - Name of lecturer (denormalized for query performance)
  - `action` (text) - Type of action: 'entry', 'exit', 'temp_out', 'student_entry'
  - `method` (text) - How action was triggered: 'rfid_outside', 'rfid_inside', 'button'
  - `timestamp` (timestamptz) - When the activity occurred
  - `created_at` (timestamptz) - Record creation timestamp

  ## 2. Security
  - Enable RLS on both tables
  - Allow public read access (local network only, no authentication needed for monitoring)
  - Restrict write operations to service role only (Raspberry Pi backend)

  ## 3. Indexes
  - Index on `lecturers.rfid_tag` for fast lookups during door access
  - Index on `lecturers.status` for dashboard queries
  - Index on `activity_logs.timestamp` for chronological queries
  - Index on `activity_logs.lecturer_id` for per-lecturer activity history

  ## 4. Important Notes
  - Status values: 'in_room' (present), 'temporarily_out' (brief absence), 'not_in_room' (left for the day)
  - Action values: 'entry' (entered room), 'exit' (left room), 'temp_out' (temporary absence), 'student_entry' (student access)
  - Method values: 'rfid_outside' (RFID scan from outside), 'rfid_inside' (RFID scan from inside), 'button' (button press)
  - System runs on local network without internet access
*/

-- Create lecturers table
CREATE TABLE IF NOT EXISTS lecturers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rfid_tag text UNIQUE NOT NULL,
  name text NOT NULL,
  title text DEFAULT '',
  status text DEFAULT 'not_in_room' CHECK (status IN ('in_room', 'temporarily_out', 'not_in_room')),
  last_activity timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create activity_logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lecturer_id uuid REFERENCES lecturers(id) ON DELETE CASCADE,
  lecturer_name text NOT NULL,
  action text NOT NULL CHECK (action IN ('entry', 'exit', 'temp_out', 'student_entry')),
  method text NOT NULL CHECK (method IN ('rfid_outside', 'rfid_inside', 'button')),
  timestamp timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_lecturers_rfid_tag ON lecturers(rfid_tag);
CREATE INDEX IF NOT EXISTS idx_lecturers_status ON lecturers(status);
CREATE INDEX IF NOT EXISTS idx_activity_logs_timestamp ON activity_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_lecturer_id ON activity_logs(lecturer_id);

-- Enable Row Level Security
ALTER TABLE lecturers ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (local network monitoring)
CREATE POLICY "Allow public read access to lecturers"
  ON lecturers FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to activity logs"
  ON activity_logs FOR SELECT
  USING (true);

-- Insert sample lecturers for testing
INSERT INTO lecturers (rfid_tag, name, title, status) VALUES
  ('RFID001', 'Dr. Ahmad Subki', 'Dr.', 'not_in_room'),
  ('RFID002', 'Prof. Siti Nurhaliza', 'Prof.', 'not_in_room'),
  ('RFID003', 'Dr. Muhammad Rizki', 'Dr.', 'not_in_room'),
  ('RFID004', 'Ir. Dewi Kartika', 'Ir.', 'not_in_room'),
  ('RFID005', 'Dr. Budi Santoso', 'Dr.', 'not_in_room')
ON CONFLICT (rfid_tag) DO NOTHING;