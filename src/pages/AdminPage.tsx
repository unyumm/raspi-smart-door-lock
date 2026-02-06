import { useEffect, useState } from 'react';
import { Building2, Unlock, Smartphone } from 'lucide-react';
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
    console.log('[KONTROL] Mode pendaftaran RFID aktif');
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

        <div className="w-72 sticky top-28">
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
    </div>
  );
}
