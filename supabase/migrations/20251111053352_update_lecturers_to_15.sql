/*
  # Update Lecturers to 15 with Alternating Titles

  ## Overview
  Updates the lecturers table with 15 dosen with alternating Dr. and Ir. titles
  distributed across different statuses.

  ## Distribution
  - 5 dosen with Dr. title
  - 5 dosen with Ir. title
  - 5 dosen with Dr. title (second batch)

  ## Status Distribution
  - 5 dosen: Di Ruangan (in_room)
  - 5 dosen: Keluar Sementara (temporarily_out)
  - 5 dosen: Sudah Pulang (gone_home)
*/

-- Delete existing sample data
DELETE FROM lecturers;

-- Insert 15 lecturers with alternating titles
INSERT INTO lecturers (rfid_tag, name, title, status) VALUES
  ('RFID001', 'Ahmad Subki', 'Dr.', 'in_room'),
  ('RFID002', 'Siti Nurhaliza', 'Ir.', 'in_room'),
  ('RFID003', 'Muhammad Rizki', 'Dr.', 'in_room'),
  ('RFID004', 'Dewi Kartika', 'Ir.', 'in_room'),
  ('RFID005', 'Budi Santoso', 'Dr.', 'in_room'),
  ('RFID006', 'Rina Wijaya', 'Ir.', 'temporarily_out'),
  ('RFID007', 'Hendra Kusuma', 'Dr.', 'temporarily_out'),
  ('RFID008', 'Citra Dewi', 'Ir.', 'temporarily_out'),
  ('RFID009', 'Reza Pratama', 'Dr.', 'temporarily_out'),
  ('RFID010', 'Linda Suryani', 'Ir.', 'temporarily_out'),
  ('RFID011', 'Agus Setiawan', 'Dr.', 'gone_home'),
  ('RFID012', 'Mega Putri', 'Ir.', 'gone_home'),
  ('RFID013', 'Indra Gunawan', 'Dr.', 'gone_home'),
  ('RFID014', 'Susi Handoko', 'Ir.', 'gone_home'),
  ('RFID015', 'Teguh Prasetyo', 'Dr.', 'gone_home');