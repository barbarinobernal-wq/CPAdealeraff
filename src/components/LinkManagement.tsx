import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link as LinkIcon, Users, Save, Search, Trash2, UserCog, Mail, Shield } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const mockLinks = [
  { id: '#1230', title: '(Web/Wap) #L22 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$12.81' },
  { id: '#1675', title: '(Web/Wap) #L57 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$11.36' },
  { id: '#1191', title: '(Web/Wap) #L1 V2 (Biweekly) - Premium Offer - US/UK/C...', payout: '$10.98' },
  { id: '#2617', title: '(Web/Wap) #L32 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$11.11' },
  { id: '#1475', title: '(Web/Wap) #L48 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$13.79' },
  { id: '#2919', title: '(Web/Wap) #L60 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$13.55' },
  { id: '#1307', title: '(Web/Wap) #L49 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$14.52' },
  { id: '#1170', title: '(Web/Wap) #L33 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$11.84' },
  { id: '#1698', title: '(Web/Wap) #L20 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$11.35' },
  { id: '#2231', title: '(Web/Wap) #L28 V2 (Biweekly) - Premium Offer - US/UK/...', payout: '$12.69' },
];

export default function LinkManagement() {
  const [activeSubTab, setActiveSubTab] = useState('links');
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('dealeraff_mock_db') || '[]');
    // Add the hardcoded admin for display if not already there
    const admin = { name: 'System Admin', email: '890305@wty.com', id: '0001', role: 'admin' };
    if (!storedUsers.some((u: any) => u.email === admin.email)) {
      setUsers([admin, ...storedUsers]);
    } else {
      setUsers(storedUsers);
    }
  }, [activeSubTab]);

  const handleDeleteUser = (email: string) => {
    if (email === '890305@wty.com') {
      alert("Cannot delete the primary admin account.");
      return;
    }
    const updatedUsers = users.filter(u => u.email !== email);
    setUsers(updatedUsers);
    // Filter out the hardcoded admin before saving back to mock DB
    const dbUsers = updatedUsers.filter(u => u.email !== '890305@wty.com');
    localStorage.setItem('dealeraff_mock_db', JSON.stringify(dbUsers));
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.id.includes(searchQuery)
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => { setActiveSubTab('links'); setSearchQuery(''); }}
            className={cn(
              "flex items-center space-x-2 text-2xl font-bold transition-colors",
              activeSubTab === 'links' ? "text-[#0B0D17]" : "text-[#B0B7C3]"
            )}
          >
            <LinkIcon className={cn("w-6 h-6", activeSubTab === 'links' ? "text-[#5D5FEF]" : "text-[#B0B7C3]")} />
            <span>Link Management</span>
          </button>
          <button 
            onClick={() => { setActiveSubTab('users'); setSearchQuery(''); }}
            className={cn(
              "flex items-center space-x-2 text-2xl font-bold transition-colors",
              activeSubTab === 'users' ? "text-[#0B0D17]" : "text-[#B0B7C3]"
            )}
          >
            <Users className={cn("w-6 h-6", activeSubTab === 'users' ? "text-[#5D5FEF]" : "text-[#B0B7C3]")} />
            <span>User Management</span>
          </button>
        </div>
        <button className="flex items-center space-x-2 bg-[#5D5FEF] text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-[#5D5FEF]/20 hover:bg-[#4A4CCF] transition-all active:scale-95">
          <Save className="w-5 h-5" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-xl font-bold text-[#0B0D17]">
                {activeSubTab === 'links' ? 'Tracking Links (Payout < $15)' : 'Registered Affiliates'}
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                {activeSubTab === 'links' 
                  ? 'Modify the tracking links for each individual offer ID.' 
                  : 'Manage registered user accounts and their permissions.'}
              </p>
            </div>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder={activeSubTab === 'links' ? "Search ID or Title..." : "Search Name, Email or ID..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/10 focus:border-[#5D5FEF] transition-all"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {activeSubTab === 'links' ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wider border-b border-gray-50">
                    <th className="pb-4 px-2">Offer ID</th>
                    <th className="pb-4 px-2">Offer Title</th>
                    <th className="pb-4 px-2">Payout</th>
                    <th className="pb-4 px-2">Custom Tracking Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {mockLinks.filter(l => l.title.toLowerCase().includes(searchQuery.toLowerCase()) || l.id.includes(searchQuery)).map((link) => (
                    <tr key={link.id} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="py-5 px-2 text-sm font-bold text-[#5D5FEF]">{link.id}</td>
                      <td className="py-5 px-2 text-sm text-[#4A5568] max-w-md truncate">{link.title}</td>
                      <td className="py-5 px-2 text-sm font-bold text-[#2ECC71]">{link.payout}</td>
                      <td className="py-5 px-2">
                        <input 
                          type="text" 
                          placeholder="Enter custom link for this ID..." 
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs italic text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/10 focus:border-[#5D5FEF] transition-all"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wider border-b border-gray-50">
                    <th className="pb-4 px-2">Affiliate</th>
                    <th className="pb-4 px-2">Contact</th>
                    <th className="pb-4 px-2">ID</th>
                    <th className="pb-4 px-2">Role</th>
                    <th className="pb-4 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredUsers.map((user) => (
                    <tr key={user.email} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="py-5 px-2">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3 text-[#5D5FEF] font-bold text-xs">
                            {user.name.charAt(0)}
                          </div>
                          <span className="text-sm font-bold text-[#0B0D17]">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-5 px-2">
                        <div className="flex items-center text-sm text-gray-500">
                          <Mail className="w-3 h-3 mr-2" />
                          {user.email}
                        </div>
                      </td>
                      <td className="py-5 px-2 text-sm text-gray-400">#{user.id}</td>
                      <td className="py-5 px-2">
                        <span className={cn(
                          "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                          user.role === 'admin' ? "bg-purple-50 text-purple-600" : "bg-blue-50 text-blue-600"
                        )}>
                          <Shield className="w-2 h-2 inline mr-1" />
                          {user.role || 'Affiliate'}
                        </span>
                      </td>
                      <td className="py-5 px-2 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button className="p-2 text-gray-400 hover:text-[#5D5FEF] hover:bg-[#5D5FEF]/10 rounded-lg transition-colors">
                            <UserCog className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteUser(user.email)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
