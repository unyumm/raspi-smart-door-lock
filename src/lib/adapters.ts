import type { Dosen } from './api';
import type { Database } from './database.types';

type Lecturer = Database['public']['Tables']['lecturers']['Row'];

export function dosenToLecturer(dosen: Dosen): Lecturer {
  const statusMap: Record<string, 'in_room' | 'temporarily_out' | 'gone_home' | 'not_in_room'> = {
    HADIR: 'in_room',
    TIDAK_HADIR: 'not_in_room',
  };

  return {
    id: dosen.id,
    title: '',
    name: dosen.nama,
    rfid_tag: dosen.rfid_uid || '',
    status: statusMap[dosen.status_kehadiran] || 'not_in_room',
    last_action: dosen.pintu_terakhir === 'MASUK' ? 'entry' : dosen.pintu_terakhir === 'KELUAR' ? 'exit' : null,
    last_action_time: new Date(dosen.waktu_terakhir),
    created_at: new Date(dosen.waktu_terakhir),
  };
}

export function lecturerToDosen(lecturer: Lecturer): Dosen {
  const statusMap: Record<string, 'HADIR' | 'TIDAK_HADIR'> = {
    in_room: 'HADIR',
    temporarily_out: 'TIDAK_HADIR',
    gone_home: 'TIDAK_HADIR',
    not_in_room: 'TIDAK_HADIR',
  };

  const pintuMap: Record<string, 'MASUK' | 'KELUAR' | null> = {
    entry: 'MASUK',
    exit: 'KELUAR',
  };

  return {
    id: lecturer.id,
    nama: lecturer.name,
    rfid_uid: lecturer.rfid_tag || null,
    status_kehadiran: statusMap[lecturer.status] || 'TIDAK_HADIR',
    pintu_terakhir: lecturer.last_action ? pintuMap[lecturer.last_action] || null : null,
    waktu_terakhir: lecturer.last_action_time.toISOString(),
    aktif: true,
  };
}
