import { UserCircle } from 'lucide-react';
import type { Database } from '../lib/database.types';

type Lecturer = Database['public']['Tables']['lecturers']['Row'];

interface LecturerCardProps {
  lecturer: Lecturer;
}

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

export function LecturerCard({ lecturer }: LecturerCardProps) {
  const config = statusConfig[lecturer.status];

  const formatLastActivityTime = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes} WIB`;
    } catch {
      return 'Waktu tidak tersedia';
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border-2 ${config.borderColor} ${config.bgColor} transition-all duration-300 hover:shadow-lg`}>
      <div className={`absolute top-0 left-0 w-full h-1 ${config.color}`}></div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-full ${config.color} bg-opacity-20`}>
              <UserCircle className={`w-6 h-6 ${config.color.replace('bg-', 'text-')}`} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-lg leading-tight">
                {lecturer.title} {lecturer.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Terakhir terpantau: {formatLastActivityTime(lecturer.last_activity)}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <div className={`inline-flex items-center px-3 py-1.5 rounded-full font-medium text-sm ${config.color} bg-opacity-20 ${config.textColor}`}>
            <span className={`w-2 h-2 rounded-full ${config.color} mr-2 animate-pulse`}></span>
            {config.label}
          </div>
        </div>
      </div>
    </div>
  );
}
