import React from 'react';
import { motion } from 'motion/react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, CreditCard, History, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const transactions = [
  { id: 1, type: 'Withdrawal', amount: '-$150.00', status: 'Completed', date: '2026-04-05', method: 'PayPal' },
  { id: 2, type: 'Earnings', amount: '+$45.20', status: 'Approved', date: '2026-04-04', method: 'Offer ID: 1002' },
  { id: 3, type: 'Earnings', amount: '+$12.00', status: 'Approved', date: '2026-04-04', method: 'Offer ID: 1001' },
  { id: 4, type: 'Withdrawal', amount: '-$200.00', status: 'Pending', date: '2026-04-02', method: 'Wire Transfer' },
];

export default function Wallet() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#5D5FEF] to-[#4A4CCF] rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-wider mb-1">Total Balance</p>
                <h2 className="text-4xl font-bold">$ 1,240.50</h2>
              </div>
              <WalletIcon className="w-10 h-10 text-white/30" />
            </div>
            <div className="flex space-x-4">
              <button className="flex-1 bg-white text-[#5D5FEF] py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-white/90 transition-colors">
                <Plus className="w-5 h-5" />
                <span>Withdraw Funds</span>
              </button>
              <button className="flex-1 bg-white/10 text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-white/20 transition-colors border border-white/20">
                <CreditCard className="w-5 h-5" />
                <span>Payment Methods</span>
              </button>
            </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="text-gray-500 text-sm font-medium mb-4">Pending Payouts</h3>
            <p className="text-3xl font-bold text-gray-800">$ 320.00</p>
            <p className="text-xs text-gray-400 mt-1">Next payout scheduled for April 15th</p>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Minimum Withdrawal</span>
              <span className="text-sm font-bold text-gray-800">$ 50.00</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#2ECC71] h-full w-[80%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 flex items-center">
            <History className="w-5 h-5 mr-2 text-[#5D5FEF]" />
            Transaction History
          </h3>
          <button className="text-sm text-[#5D5FEF] font-medium hover:underline">View All</button>
        </div>
        <div className="divide-y divide-gray-50">
          {transactions.map((tx) => (
            <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={cn(
                  "p-2 rounded-full",
                  tx.type === 'Withdrawal' ? "bg-red-50 text-red-500" : "bg-green-50 text-green-500"
                )}>
                  {tx.type === 'Withdrawal' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{tx.type}</p>
                  <p className="text-xs text-gray-400">{tx.method} • {tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn(
                  "font-bold",
                  tx.type === 'Withdrawal' ? "text-red-500" : "text-green-500"
                )}>{tx.amount}</p>
                <p className={cn(
                  "text-[10px] font-bold uppercase tracking-wider",
                  tx.status === 'Completed' ? "text-green-500" : "text-orange-500"
                )}>{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
