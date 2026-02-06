export interface Dosen {
  id: string;
  nama: string;
  rfid_uid: string | null;
  status_kehadiran: 'HADIR' | 'TIDAK_HADIR';
  pintu_terakhir: 'MASUK' | 'KELUAR' | null;
  waktu_terakhir: string;
  aktif: boolean;
}

let dosenData: Dosen[] = [
  {
    id: '1',
    nama: 'Dr. Ahmad Rizki',
    rfid_uid: 'RF001',
    status_kehadiran: 'HADIR',
    pintu_terakhir: 'MASUK',
    waktu_terakhir: new Date().toISOString(),
    aktif: true,
  },
  {
    id: '2',
    nama: 'Prof. Siti Nurhaliza',
    rfid_uid: 'RF002',
    status_kehadiran: 'TIDAK_HADIR',
    pintu_terakhir: 'KELUAR',
    waktu_terakhir: new Date(Date.now() - 3600000).toISOString(),
    aktif: true,
  },
  {
    id: '3',
    nama: 'Dr. Budi Santoso',
    rfid_uid: null,
    status_kehadiran: 'TIDAK_HADIR',
    pintu_terakhir: null,
    waktu_terakhir: new Date(Date.now() - 86400000).toISOString(),
    aktif: true,
  },
];

const MOCK_DELAY = 300;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getAllDosen(): Promise<Dosen[]> {
  await delay(MOCK_DELAY);
  return [...dosenData];
}

export async function updateDosen(
  id: string,
  updates: Partial<Pick<Dosen, 'nama' | 'rfid_uid' | 'status_kehadiran'>>
): Promise<boolean> {
  await delay(MOCK_DELAY);

  const dosen = dosenData.find((d) => d.id === id);
  if (!dosen) return false;

  if (updates.nama) dosen.nama = updates.nama;
  if (updates.rfid_uid !== undefined) dosen.rfid_uid = updates.rfid_uid;
  if (updates.status_kehadiran) dosen.status_kehadiran = updates.status_kehadiran;

  return true;
}

export async function deleteDosen(id: string): Promise<boolean> {
  await delay(MOCK_DELAY);

  const index = dosenData.findIndex((d) => d.id === id);
  if (index === -1) return false;

  dosenData.splice(index, 1);
  return true;
}

export async function rfidDetected(rfid_uid: string): Promise<{
  success: boolean;
  dosen?: Dosen;
  message: string;
}> {
  await delay(MOCK_DELAY);

  const dosen = dosenData.find((d) => d.rfid_uid === rfid_uid);
  if (!dosen) {
    return {
      success: false,
      message: 'RFID tidak terdaftar',
    };
  }

  const newStatus: 'HADIR' | 'TIDAK_HADIR' =
    dosen.status_kehadiran === 'HADIR' ? 'TIDAK_HADIR' : 'HADIR';
  const newPintu: 'MASUK' | 'KELUAR' =
    dosen.status_kehadiran === 'HADIR' ? 'KELUAR' : 'MASUK';

  dosen.status_kehadiran = newStatus;
  dosen.pintu_terakhir = newPintu;
  dosen.waktu_terakhir = new Date().toISOString();

  return {
    success: true,
    dosen: { ...dosen },
    message: `${dosen.nama} - ${newPintu}`,
  };
}

export async function openDoor(source: 'RFID' | 'TOMBOL_MANUAL' | 'WEB_ADMIN'): Promise<boolean> {
  await delay(MOCK_DELAY);

  console.log(`[DOOR] Membuka pintu dari: ${source}`);
  return true;
}

export async function addDosen(dosen: Omit<Dosen, 'id' | 'waktu_terakhir'>): Promise<Dosen | null> {
  await delay(MOCK_DELAY);

  const newDosen: Dosen = {
    ...dosen,
    id: String(Math.max(...dosenData.map((d) => parseInt(d.id, 10)), 0) + 1),
    waktu_terakhir: new Date().toISOString(),
  };

  dosenData.push(newDosen);
  return { ...newDosen };
}
