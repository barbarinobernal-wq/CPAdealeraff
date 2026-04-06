import React from 'react';
import { motion } from 'motion/react';
import { MousePointer2, Clock, MapPin, Monitor, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const clickData = [
  { id: 1, offer: 'Premium VPN', time: '16:25:10', geo: 'United States', device: 'Windows', status: 'Approved', ip: '192.168.1.1' },
  { id: 2, offer: 'Fitness App', time: '16:20:05', geo: 'United Kingdom', device: 'iPhone', status: 'Rejected', ip: '10.0.0.5' },
  { id: 3, offer: 'Survey Rewards', time: '16:15:44', geo: 'Canada', device: 'Android', status: 'Approved', ip: '172.16.0.10' },
  { id: 4, offer: 'Crypto Exchange', time: '16:10:12', geo: 'Germany', device: 'MacBook', status: 'Pending', ip: '8.8.8.8' },
  { id: 5, offer: 'Premium VPN', time: '16:05:33', geo: 'United States', device: 'Windows', status: 'Approved', ip: '192.168.1.2' },
];

export default function Clicks() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <MousePointer2 className="w-6 h-6 mr-2 text-[#5D5FEF]" />
          Click Logs
        </h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
            Export CSV
          </button>
          <button className="px-4 py-2 bg-[#5D5FEF] text-white rounded-lg text-sm font-medium hover:bg-[#4A4CCF]">
            Refresh Logs
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Time</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Offer</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">GEO</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Device</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">IP Address</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {clickData.map((click) => (
                <tr key={click.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-3 h-3 mr-2 text-gray-400" />
                      {click.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{click.offer}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-3 h-3 mr-2 text-gray-400" />
                      {click.geo}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Monitor className="w-3 h-3 mr-2 text-gray-400" />
                      {click.device}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-mono">{click.ip}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {click.status === 'Approved' && (
                        <span className="flex items-center px-2 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Approved
                        </span>
                      )}
                      {click.status === 'Rejected' && (
                        <span className="flex items-center px-2 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          <XCircle className="w-3 h-3 mr-1" />
                          Rejected
                        </span>
                      )}
                      {click.status === 'Pending' && (
                        <span className="flex items-center px-2 py-1 bg-orange-50 text-orange-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          <Clock className="w-3 h-3 mr-1" />
                          Pending
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
