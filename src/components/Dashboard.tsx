import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const data = [
  { time: '00:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '03:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '06:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '09:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '12:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '15:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '18:00', clicks: 0, conversions: 0, payout: 0 },
  { time: '21:00', clicks: 0, conversions: 0, payout: 0 },
];

const StatCard = ({ title, approved, pending, color, balance }: { title: string, approved?: string, pending?: string, color: string, balance?: string }) => (
  <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
    <div className={cn("h-10 flex items-center justify-center text-white font-bold text-sm", color)}>
      {title}
    </div>
    <div className="p-4 flex justify-between items-center">
      {balance ? (
        <div className="w-full text-center py-2">
          <p className="text-xs text-gray-400 uppercase mb-1">Withdrawable</p>
          <p className="text-2xl font-bold text-[#2ECC71]">$ {balance}</p>
        </div>
      ) : (
        <>
          <div className="text-center flex-1 border-r border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase mb-1">Approved Income</p>
            <p className="text-lg font-semibold text-gray-600">$ {approved}</p>
          </div>
          <div className="text-center flex-1">
            <p className="text-[10px] text-gray-400 uppercase mb-1">Pending Income</p>
            <p className="text-lg font-semibold text-gray-600">$ {pending}</p>
          </div>
        </>
      )}
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Earned" approved="0.00" pending="0.00" color="bg-[#00D1FF]" />
        <StatCard title="Today" approved="0.00" pending="0.00" color="bg-[#7B61FF]" />
        <StatCard title="Balance" balance="0.00" color="bg-[#2ECC71]" />
      </div>

      {/* Summary Chart Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-medium text-gray-600">Summary</h2>
            <select className="bg-gray-50 border border-gray-200 text-gray-600 text-sm rounded-md px-3 py-1 focus:outline-none">
              <option>Today</option>
              <option>Yesterday</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <button className="p-1 hover:bg-gray-100 rounded">_</button>
            <button className="p-1 hover:bg-gray-100 rounded">□</button>
            <button className="p-1 hover:bg-gray-100 rounded">×</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8 text-center">
          <div>
            <p className="text-xs text-[#FF4D4D] font-medium mb-1">Approved Income</p>
            <p className="text-2xl font-bold text-[#FF4D4D]">$ 0.00</p>
          </div>
          <div>
            <p className="text-xs text-[#FFA500] font-medium mb-1">Pending Income</p>
            <p className="text-2xl font-bold text-[#FFA500]">$ 0.00</p>
          </div>
          <div>
            <p className="text-xs text-[#2ECC71] font-medium mb-1">Conversions</p>
            <p className="text-2xl font-bold text-[#2ECC71]">0</p>
          </div>
          <div>
            <p className="text-xs text-[#007BFF] font-medium mb-1">Clicks</p>
            <p className="text-2xl font-bold text-[#007BFF]">0</p>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#999', fontSize: 10 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#999', fontSize: 10 }}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend 
                verticalAlign="top" 
                align="center" 
                iconType="rect"
                wrapperStyle={{ paddingBottom: '20px' }}
              />
              <Line 
                type="monotone" 
                dataKey="clicks" 
                stroke="#A3E4D7" 
                strokeWidth={2} 
                dot={false} 
                name="Clicks"
              />
              <Line 
                type="monotone" 
                dataKey="conversions" 
                stroke="#D5DBDB" 
                strokeWidth={2} 
                dot={false} 
                name="Conversions"
              />
              <Line 
                type="monotone" 
                dataKey="payout" 
                stroke="#F1948A" 
                strokeWidth={2} 
                dot={false} 
                name="Payout"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
