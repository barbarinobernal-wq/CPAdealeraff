import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ExternalLink, DollarSign, Globe, Smartphone } from 'lucide-react';

const offers = [
  { id: 1, name: 'Premium VPN - Global', category: 'Utilities', payout: '$2.50', type: 'CPA', geo: 'Global', device: 'All' },
  { id: 2, name: 'Fitness App Subscription', category: 'Health', payout: '$15.00', type: 'CPS', geo: 'US, UK, CA', device: 'Mobile' },
  { id: 3, name: 'Survey Rewards - Tier 1', category: 'Surveys', payout: '$1.20', type: 'CPL', geo: 'US', device: 'Desktop' },
  { id: 4, name: 'Crypto Exchange Signup', category: 'Finance', payout: '$8.00', type: 'CPA', geo: 'Europe', device: 'All' },
  { id: 5, name: 'E-commerce Flash Sale', category: 'Shopping', payout: '5%', type: 'RevShare', geo: 'Global', device: 'All' },
];

export default function Offers() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">All Offers</h1>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search offers..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Offer Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payout</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">GEO</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Device</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {offers.map((offer) => (
              <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{offer.name}</div>
                  <div className="text-xs text-gray-400">ID: {offer.id}00{offer.id}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium">
                    {offer.category}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-[#2ECC71]">{offer.payout}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{offer.type}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Globe className="w-3 h-3 mr-1 text-gray-400" />
                    {offer.geo}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Smartphone className="w-3 h-3 mr-1 text-gray-400" />
                    {offer.device}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 text-[#5D5FEF] hover:bg-[#5D5FEF]/10 rounded-lg transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
