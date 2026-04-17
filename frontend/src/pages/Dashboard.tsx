import { useAuthStore } from '../store/authStore';
import { Users, Calendar, Syringe, Activity } from 'lucide-react';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);

  const stats = [
    { name: 'Total Patients', value: '1,245', icon: Users, change: '+12%', trend: 'up' },
    { name: 'Today\'s Appointments', value: '24', icon: Calendar, change: '4 left', trend: 'neutral' },
    { name: 'Pending Vaccinations', value: '18', icon: Syringe, change: 'Due this week', trend: 'neutral' },
    { name: 'Growth Anomalies', value: '3', icon: Activity, change: 'Requires review', trend: 'down' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Dr. {user?.lastName || 'Doe'}</h1>
          <p className="text-slate-500">Here's what's happening at the clinic today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary-50 rounded-xl">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={`font-medium ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-slate-500'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Placeholder for Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-96 flex items-center justify-center">
          <p className="text-slate-500 font-medium">Patient Growth Chart Component (Recharts)</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-96 flex items-center justify-center">
          <p className="text-slate-500 font-medium">Upcoming Appointments List Component</p>
        </div>
      </div>
    </div>
  );
}
