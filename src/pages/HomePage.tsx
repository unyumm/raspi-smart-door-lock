import { useEffect, useState } from 'react';
import { Building2, Users, Activity, Home, LogIn } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { LecturerCard } from '../components/LecturerCard';
import { LoginModal } from '../components/LoginModal';
import type { Database } from '../lib/database.types';
import { useNavigate } from 'react-router-dom';

type Lecturer = Database['public']['Tables']['lecturers']['Row'];

export function HomePage() {
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchLecturers();

    if (!supabase) {
      return;
    }

    const lecturersSubscription = supabase
      .channel('lecturers-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'lecturers' },
        () => {
          fetchLecturers();
        }
      )
      .subscribe();

    return () => {
      lecturersSubscription.unsubscribe();
    };
  }, []);

  async function fetchLecturers() {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('lecturers')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error fetching lecturers:', error);
    } else {
      setLecturers(data || []);
    }
    setLoading(false);
  }

  const handleLogin = async (username: string, password: string) => {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      localStorage.setItem('adminUsername', username);
      setShowLoginModal(false);
      navigate('/admin');
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const inRoomCount = lecturers.filter(l => l.status === 'in_room').length;
  const tempOutCount = lecturers.filter(l => l.status === 'temporarily_out').length;
  const goneHomeCount = lecturers.filter(l => l.status === 'gone_home').length;
  const totalLecturers = lecturers.length;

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
                <p className="text-base text-blue-600 mt-1">
                  Akses Sistem: http://arcadespinnerpi <span className="text-sm text-slate-600">(akses web ini dengan jaringan satu unri)</span>
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Jurusan Teknik Elektro, Universitas Riau
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowLoginModal(true)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-900 rounded-lg hover:shadow-lg transition-all whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              Login Admin
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Di Ruangan</p>
                <p className="text-3xl font-bold text-emerald-600">{inRoomCount}</p>
              </div>
              <div className="p-4 bg-emerald-100 rounded-full">
                <Users className="w-7 h-7 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Keluar Sementara</p>
                <p className="text-3xl font-bold text-amber-600">{tempOutCount}</p>
              </div>
              <div className="p-4 bg-amber-100 rounded-full">
                <Activity className="w-7 h-7 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Sudah Pulang</p>
                <p className="text-3xl font-bold text-blue-600">{goneHomeCount}</p>
              </div>
              <div className="p-4 bg-blue-100 rounded-full">
                <Home className="w-7 h-7 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Total Dosen</p>
                <p className="text-3xl font-bold text-slate-700">{totalLecturers}</p>
              </div>
              <div className="p-4 bg-slate-100 rounded-full">
                <Building2 className="w-7 h-7 text-slate-700" />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700"></div>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">Status Dosen</h2>
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm" style={{ height: '400px' }}>
              <div className="auto-scroll">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
                  {lecturers.map((lecturer) => (
                    <LecturerCard key={lecturer.id} lecturer={lecturer} />
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
                  {lecturers.map((lecturer) => (
                    <LecturerCard key={`${lecturer.id}-duplicate`} lecturer={lecturer} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 border-t border-slate-700 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-2">
                http://arcadeespinnerpi
              </p>
              <p className="text-lg text-slate-300">
                Akses sistem monitoring dari browser Anda
              </p>
            </div>
            <div className="border-t border-slate-700 pt-4">
              <p className="text-center text-sm text-slate-400">
                Sistem Kunci Pintu Cerdas • Raspberry Pi 4 • Universitas Riau
              </p>
            </div>
          </div>
        </div>
      </footer>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
