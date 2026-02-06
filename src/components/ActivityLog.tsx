import { ArrowDownCircle, ArrowUpCircle, Clock, DoorOpen, UserPlus } from 'lucide-react';
import type { Database } from '../lib/database.types';

type ActivityLog = Database['public']['Tables']['activity_logs']['Row'];

interface ActivityLogProps {
  activities: ActivityLog[];
}

const actionConfig = {
  entry: {
    label: 'Masuk',
    icon: ArrowDownCircle,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100'
  },
  exit: {
    label: 'Keluar',
    icon: ArrowUpCircle,
    color: 'text-rose-600',
    bgColor: 'bg-rose-100'
  },
  temp_out: {
    label: 'Keluar Sementara',
    icon: Clock,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100'
  },
  student_entry: {
    label: 'Akses Mahasiswa',
    icon: UserPlus,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  }
};

const methodLabels = {
  rfid_outside: 'RFID (Luar)',
  rfid_inside: 'RFID (Dalam)',
  button: 'Tombol'
};

export function ActivityLog({ activities }: ActivityLogProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-700 rounded-lg">
            <DoorOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Aktivitas Terbaru</h2>
            <p className="text-sm text-slate-600">Monitoring keluar masuk secara real-time</p>
          </div>
        </div>
      </div>

      <div className="max-h-[500px] overflow-y-auto">
        {activities.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <DoorOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Belum ada aktivitas tercatat</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activities.map((activity) => {
              const config = actionConfig[activity.action];
              const Icon = config.icon;
              const timestamp = new Date(activity.timestamp);
              const timeStr = timestamp.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
              });
              const dateStr = timestamp.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              });

              return (
                <div key={activity.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-full ${config.bgColor} flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-slate-800">
                            {activity.lecturer_name}
                          </p>
                          <p className="text-sm text-slate-600 mt-0.5">
                            <span className={`font-medium ${config.color}`}>{config.label}</span>
                            <span className="text-slate-400 mx-1.5">•</span>
                            <span>{methodLabels[activity.method]}</span>
                          </p>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-medium text-slate-700">{timeStr}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{dateStr}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
