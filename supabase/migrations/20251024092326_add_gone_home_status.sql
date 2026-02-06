/*
  # Add 'Sudah Pulang' (Gone Home) Status

  ## Overview
  Adds a new status option 'gone_home' to the lecturer status system to track
  lecturers who have finished work and gone home for the day.

  ## Changes
  1. Modify the status check constraint to include 'gone_home' option
  2. Update sample data to reflect the new distribution:
     - 1 lecturer in room
     - 2 lecturers temporarily out
     - 2 lecturers gone home

  ## Status Options
  - `in_room` - Lecturer is currently in the room
  - `temporarily_out` - Lecturer is temporarily absent (brief break)
  - `gone_home` - Lecturer has finished work and gone home
  - `not_in_room` - Lecturer has not entered yet (default/initial state)

  ## Important Notes
  - This migration safely updates the constraint without data loss
  - Existing data is preserved and updated with new sample values
*/

-- Drop the existing check constraint
ALTER TABLE lecturers DROP CONSTRAINT IF EXISTS lecturers_status_check;

-- Add new check constraint with 'gone_home' status
ALTER TABLE lecturers ADD CONSTRAINT lecturers_status_check 
  CHECK (status IN ('in_room', 'temporarily_out', 'gone_home', 'not_in_room'));

-- Update sample data to match required distribution
-- 1 dosen di ruangan, 2 keluar sementara, 2 sudah pulang

UPDATE lecturers 
SET status = 'in_room', last_activity = now() 
WHERE rfid_tag = 'RFID001';

UPDATE lecturers 
SET status = 'temporarily_out', last_activity = now() - interval '15 minutes'
WHERE rfid_tag = 'RFID002';

UPDATE lecturers 
SET status = 'temporarily_out', last_activity = now() - interval '30 minutes'
WHERE rfid_tag = 'RFID003';

UPDATE lecturers 
SET status = 'gone_home', last_activity = now() - interval '2 hours'
WHERE rfid_tag = 'RFID004';

UPDATE lecturers 
SET status = 'gone_home', last_activity = now() - interval '1 hour'
WHERE rfid_tag = 'RFID005';