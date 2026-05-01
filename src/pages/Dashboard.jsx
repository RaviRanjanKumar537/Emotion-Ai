import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { TrendingUp, Activity, Heart, ShieldAlert } from 'lucide-react'

const data = [
  { name: 'Mon', stress: 45, mood: 60 },
  { name: 'Tue', stress: 52, mood: 55 },
  { name: 'Wed', stress: 38, mood: 70 },
  { name: 'Thu', stress: 65, mood: 40 },
  { name: 'Fri', stress: 48, mood: 65 },
  { name: 'Sat', stress: 30, mood: 85 },
  { name: 'Sun', stress: 25, mood: 90 },
]

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-8 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Your Mood Journey</h1>
        <div className="flex gap-2 glass p-1 rounded-xl">
          <button className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white transition-all">Week</button>
          <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium shadow-lg shadow-primary/20">Month</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Main Stress Chart */}
          <div className="glass p-8 rounded-[2rem] border-white/5 relative overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary"><TrendingUp size={20} /></div>
                <h2 className="font-bold text-lg">Stress Analytics</h2>
              </div>
              <div className="text-xs font-mono text-gray-500 uppercase tracking-tighter">Real-time telemetry</div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="stress" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard icon={<Heart className="text-pink-400" />} label="Average Happiness" value="84%" sub="12% higher than average" />
            <StatCard icon={<Activity className="text-emerald-400" />} label="Mental Energy" value="High" sub="Peak performance detected" />
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="glass p-8 rounded-[2rem] border-white/5 flex flex-col gap-6">
            <h3 className="font-bold flex items-center gap-2"><ShieldAlert size={18} className="text-primary" /> System Alerts</h3>
            <div className="flex flex-col gap-4">
              <AlertItem title="Deep Breathing suggested" desc="Stress spike detected at 2:00 PM" time="1h ago" />
              <AlertItem title="Insight: Calm morning" desc="Low anxiety levels during workspace hours" time="4h ago" />
              <AlertItem title="Mood Summary" desc="Your week has been 80% positive" time="Today" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-8 rounded-[2rem] border border-white/5">
            <h3 className="font-bold mb-2">AI Summary</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Based on your facial and vocal patterns, you've shown a significant improvement in emotional stability this week. Keep up the breathing exercises!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ icon, label, value, sub }) => (
  <div className="glass p-6 rounded-[2rem] border-white/5 flex flex-col gap-4 hover:border-white/10 transition-all group">
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-all">{icon}</div>
      <span className="text-sm text-gray-400 font-medium">{label}</span>
    </div>
    <div className="flex flex-col">
      <div className="text-3xl font-bold">{value}</div>
      <p className="text-xs text-gray-500 mt-1">{sub}</p>
    </div>
  </div>
)

const AlertItem = ({ title, desc, time }) => (
  <div className="flex flex-col gap-1 border-l-2 border-white/10 pl-4 py-1 hover:border-primary transition-all">
    <div className="flex items-center justify-between">
      <span className="text-sm font-bold">{title}</span>
      <span className="text-[10px] text-gray-500 uppercase">{time}</span>
    </div>
    <p className="text-xs text-gray-400">{desc}</p>
  </div>
)

export default Dashboard
