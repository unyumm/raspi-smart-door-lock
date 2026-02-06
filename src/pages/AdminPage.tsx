import { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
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

    if (!supabase) {
      return;
    }

    const lecturersSubscription = supabase
      .channel('lecturers-changes-admin')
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

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminUsername');
    navigate('/');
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

      <main className="max-w-7xl mx-auto px-6 py-8">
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
