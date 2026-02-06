import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type Lecturer = Database['public']['Tables']['lecturers']['Row'];

const statusConfig = {
  in_room: {
    label: 'Di Ruangan',
    color: 'bg-emerald-500',
    textColor: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200'
  },
  temporarily_out: {
    label: 'Keluar Sementara',
    color: 'bg-amber-500',
    textColor: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  gone_home: {
    label: 'Sudah Pulang',
    color: 'bg-blue-500',
    textColor: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  not_in_room: {
    label: 'Tidak Di Ruangan',
    color: 'bg-slate-400',
    textColor: 'text-slate-700',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200'
  }
};

export function LecturerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lecturer, setLecturer] = useState<Lecturer | null>(null);
  const [loading, setLoading] = useState(true);
  // UI simulation state untuk perubahan status sementara
  // TODO: Integrasikan dengan database untuk menyimpan perubahan status secara permanen
  const [currentStatus, setCurrentStatus] = useState<Lecturer['status'] | null>(null);

  useEffect(() => {
    if (!id) return;

    fetchLecturer();

    if (!supabase) {
      return;
    }

    const subscription = supabase
      .channel(`lecturer-${id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'lecturers', filter: `id=eq.${id}` },
        () => {
          fetchLecturer();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [id]);

  async function fetchLecturer() {
    if (!id || !supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('lecturers')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Error fetching lecturer:', error);
    } else if (data) {
      setLecturer(data);
      setCurrentStatus(data.status);
    }
    setLoading(false);
  }

  // Handler untuk simulasi perubahan status admin
  // Saat ini hanya mengubah UI tanpa menyimpan ke database
  // Pengembangan selanjutnya: tambahkan API call untuk update status ke Supabase
  const handleStatusChange = (newStatus: Lecturer['status']) => {
    setCurrentStatus(newStatus);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700"></div>
      </div>
    );
  }

  if (!lecturer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100">
        <header className="bg-white shadow-md border-b border-slate-200">
          <div className="max-w-2xl mx-auto px-6 py-4">
            <button
              onClick={() => navigate('/admin')}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </button>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-6 py-12">
          <div className="text-center">
            <p className="text-slate-600">Dosen tidak ditemukan</p>
          </div>
        </main>
      </div>
    );
  }

  const config = statusConfig[currentStatus || lecturer.status];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100">
      <header className="bg-white shadow-md border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/admin')}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className={`h-2 ${config.color}`}></div>

          <div className="p-8">
            <div className="flex items-start gap-6 mb-8">
              <div className={`p-4 rounded-full ${config.color} bg-opacity-20`}>
                <UserCircle className={`w-12 h-12 ${config.color.replace('bg-', 'text-')}`} />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900">
                  {lecturer.title} {lecturer.name}
                </h1>
              </div>
            </div>

            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-200">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
                  ID RFID
                </p>
                <p className="text-lg text-slate-900 font-mono">
                  {lecturer.rfid_tag}
                </p>
              </div>

              <div className="pb-6 border-b border-slate-200">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
                  Status Saat Ini
                </p>
                <div className={`inline-flex items-center px-4 py-2.5 rounded-full font-semibold text-base ${config.color} bg-opacity-20 ${config.textColor}`}>
                  <span className={`w-3 h-3 rounded-full ${config.color} mr-3 animate-pulse`}></span>
                  {config.label}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
                  Aksi Admin
                </p>
                {/* Simulasi UI untuk perubahan status - belum terhubung ke database */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleStatusChange('in_room')}
                    className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                      currentStatus === 'in_room'
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    Di Ruangan
                  </button>
                  <button
                    onClick={() => handleStatusChange('temporarily_out')}
                    className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                      currentStatus === 'temporarily_out'
                        ? 'bg-amber-500 text-white shadow-lg'
                        : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    Keluar Sementara
                  </button>
                  <button
                    onClick={() => handleStatusChange('gone_home')}
                    className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                      currentStatus === 'gone_home'
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100'
                    }`}
                  >
                    Sudah Pulang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <p className="text-center text-sm text-slate-600">
            Sistem Kunci Pintu Cerdas • Raspberry Pi 4 • Universitas Riau
          </p>
        </div>
      </footer>
    </div>
  );
}
