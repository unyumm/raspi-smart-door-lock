import { useEffect, useState } from 'react';
import { Building2, Unlock, Smartphone, X, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllDosen } from '../lib/api';
import { dosenToLecturer } from '../lib/adapters';
import { LecturerCard } from '../components/LecturerCard';
import type { Database } from '../lib/database.types';

type Lecturer = Database['public']['Tables']['lecturers']['Row'];

export function AdminPage() {
  const navigate = useNavigate();
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRFIDModal, setShowRFIDModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [dosenName, setDosenName] = useState('');
  const [saving, setSaving] = useState(false);
  const [showRFIDAlert, setShowRFIDAlert] = useState(true);

  const dummyRFID = 'RF-04B82E1A9D';

  const handleLecturerClick = (lecturerId: string) => {
    navigate(`/admin/lecturer/${lecturerId}`);
  };

  useEffect(() => {
    fetchLecturers();

    const interval = setInterval(() => {
      fetchLecturers();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  async function fetchLecturers() {
    try {
      const dosenList = await getAllDosen();
      const lecturersList = dosenList.map(dosenToLecturer);
      setLecturers(lecturersList);
    } catch (error) {
      console.error('Error fetching lecturers:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminUsername');
    navigate('/');
  };

  const handleOpenDoor = () => {
    console.log('[KONTROL] Membuka pintu...');
  };

  const handleRegisterRFID = () => {
    setShowRFIDModal(true);
    console.log('[KONTROL] Mode pendaftaran RFID aktif');
  };

  const closeModal = () => {
    setShowRFIDModal(false);
    setShowRegistrationForm(false);
    setDosenName('');
    setSaving(false);
  };

  const handleShowRegistrationForm = () => {
    setShowRegistrationForm(true);
  };

  const handleCancel = () => {
    setShowRegistrationForm(false);
    setDosenName('');
  };

  const handleSave = async () => {
    if (!dosenName.trim()) return;

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('[SIMULASI] Dosen terdaftar:', { rfid: dummyRFID, nama: dosenName });
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100">
      <header className="bg-white shadow-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl shadow-lg">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Sistem Monitoring Kehadiran Dosen
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Jurusan Teknik Elektro, Universitas Riau
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-900 rounded-lg hover:shadow-lg transition-all whitespace-nowrap"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <div className="flex-1">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700"></div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">Status Dosen</h2>
              <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lecturers.map((lecturer) => (
                    <button
                      key={lecturer.id}
                      onClick={() => handleLecturerClick(lecturer.id)}
                      className="text-left hover:shadow-lg transition-shadow rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2"
                    >
                      <LecturerCard lecturer={lecturer} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-72 sticky top-28 space-y-4">
          {showRFIDAlert && (
            <div className="bg-white rounded-lg border-l-4 border-l-amber-500 border border-slate-200 shadow-md p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="text-amber-600 mt-0.5">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 text-sm">ID RFID Tidak Terdaftar Terdeteksi</p>
                  <p className="text-xs text-slate-600 mt-1">ID: {dummyRFID}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setShowRFIDAlert(false)}
                  className="flex-1 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded hover:bg-slate-200 transition-colors"
                >
                  Abaikan
                </button>
                <button
                  onClick={() => {
                    setShowRFIDModal(true);
                    setShowRFIDAlert(false);
                  }}
                  className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-gradient-to-r from-amber-500 to-amber-600 rounded hover:shadow-lg transition-all"
                >
                  Daftarkan
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg border border-slate-200 shadow-md p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Panel Kontrol</h3>

            <button
              onClick={handleOpenDoor}
              className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
            >
              <Unlock className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Buka Pintu
            </button>

            <button
              onClick={handleRegisterRFID}
              className="w-full px-4 py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
            >
              <Smartphone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Daftarkan ID RFID Asing
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-center text-sm text-slate-600">
            Sistem Kunci Pintu Cerdas • Raspberry Pi 4 • Universitas Riau
          </p>
        </div>
      </footer>

      {showRFIDModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4">
            {!showRegistrationForm ? (
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <AlertCircle className="w-6 h-6 text-amber-600" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">ID RFID Tidak Terdaftar</h2>
                  </div>
                  <button
                    onClick={closeModal}
                    className="text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-sm text-slate-600 mb-2">ID RFID Terdeteksi:</p>
                  <p className="font-mono text-lg font-semibold text-slate-900">{dummyRFID}</p>
                </div>

                <p className="text-slate-700 mb-8">
                  ID RFID ini belum terdaftar dalam sistem. Silakan pilih aksi berikut untuk melanjutkan.
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={closeModal}
                    className="flex-1 px-4 py-2 text-slate-700 bg-slate-100 font-semibold rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    Abaikan
                  </button>
                  <button
                    onClick={handleShowRegistrationForm}
                    className="flex-1 px-4 py-2 text-white bg-gradient-to-r from-blue-500 to-blue-600 font-semibold rounded-lg hover:shadow-lg transition-all"
                  >
                    Daftarkan
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Daftarkan Dosen Baru</h2>
                  <button
                    onClick={closeModal}
                    className="text-slate-500 hover:text-slate-700 transition-colors"
                    disabled={saving}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-sm text-slate-600 mb-1">ID RFID:</p>
                  <p className="font-mono font-semibold text-slate-900">{dummyRFID}</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Nama Dosen
                  </label>
                  <input
                    type="text"
                    value={dosenName}
                    onChange={(e) => setDosenName(e.target.value)}
                    placeholder="Masukkan nama dosen"
                    disabled={saving}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex-1 px-4 py-2 text-slate-700 bg-slate-100 font-semibold rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving || !dosenName.trim()}
                    className="flex-1 px-4 py-2 text-white bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Menyimpan...
                      </>
                    ) : (
                      'Simpan'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
