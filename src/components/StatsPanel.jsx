import React from 'react';
import { useFocusStore } from '../store/useFocusStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, Flame, BookOpen, Layers } from 'lucide-react';

export default function StatsPanel() {
  const { dailyHistory, totalFocusTime, currentStreak, longestStreak, unlockedProjects } = useFocusStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Generate 7-day focus chart data
  const chartData = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    
    chartData.push({
      name: dayLabel,
      minutes: dailyHistory[dateStr] || 0
    });
  }

  // Calculate stats for widgets
  const getWeeklyMinutes = () => {
    let sum = 0;
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      sum += dailyHistory[dateStr] || 0;
    }
    return sum;
  };

  const getMonthlyMinutes = () => {
    let sum = 0;
    const now = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      sum += dailyHistory[dateStr] || 0;
    }
    return sum;
  };

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const todayMinutes = dailyHistory[todayStr] || 0;

  const statCards = [
    {
      title: "Today's Focus",
      value: `${todayMinutes}m`,
      icon: Clock,
      color: "text-secondary-accent border-secondary-accent/20 bg-secondary-accent/5"
    },
    {
      title: "Active Streak",
      value: `${currentStreak}d`,
      icon: Flame,
      color: "text-warning-accent border-warning-accent/20 bg-warning-accent/5",
      desc: `Longest: ${longestStreak}d`
    },
    {
      title: "Research Modules",
      value: `${unlockedProjects.length}`,
      icon: BookOpen,
      color: "text-primary-accent border-primary-accent/20 bg-primary-accent/5",
      desc: "Technologies Unlocked"
    },
    {
      title: "Total Hours",
      value: `${(totalFocusTime / 60).toFixed(1)}h`,
      icon: Layers,
      color: "text-success-accent border-success-accent/20 bg-success-accent/5",
      desc: `Accumulated: ${totalFocusTime}m`
    }
  ];

  return (
    <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-custom">
        <Layers className="w-5 h-5 text-success-accent" />
        <h3 className="font-display font-bold text-base text-text-main text-left">Analytics Console</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 flex-1">
        {/* WIDGET GRID (Left Side) */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-1">
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border flex flex-col justify-between text-left ${card.color}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-display font-bold tracking-wider opacity-85">
                    {card.title}
                  </span>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="mt-3">
                  <span className="text-xl font-bold font-mono tracking-wide">{card.value}</span>
                  {card.desc && (
                    <span className="text-[8px] font-mono text-text-muted block mt-0.5">
                      {card.desc}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* RECHARTS CHART (Right Side) */}
        <div className="lg:col-span-2 bg-bg-secondary rounded-lg border border-border-custom/50 p-4 flex flex-col justify-between h-[200px] lg:h-auto min-h-[180px]">
          <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider block text-left mb-2">
            7-Day Workload Output (Minutes)
          </span>

          <div className="relative flex-1 w-full text-xs font-mono min-h-[140px]">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E293B',
                    borderColor: '#334155',
                    color: '#E5E7EB',
                    borderRadius: '6px',
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}
                  cursor={{ stroke: '#8B5CF6', strokeWidth: 1, strokeDasharray: '2 2' }}
                />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorFocus)"
                />
              </AreaChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
