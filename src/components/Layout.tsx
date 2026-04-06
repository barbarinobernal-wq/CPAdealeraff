import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Tag, 
  MousePointer2, 
  Settings, 
  Wallet as WalletIcon, 
  ShieldCheck, 
  Link as LinkIcon, 
  Bell, 
  LogOut, 
  Menu, 
  Maximize2, 
  User,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import Dashboard from './Dashboard';
import Offers from './Offers';
import Wallet from './Wallet';
import Clicks from './Clicks';
import LinkManagement from './LinkManagement';

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void, key?: string | number }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-4 py-3 text-sm font-medium transition-colors duration-200",
      active 
        ? "bg-[#5D5FEF] text-white" 
        : "text-gray-400 hover:bg-[#1A1C2E] hover:text-white"
    )}
  >
    <Icon className="w-5 h-5 mr-3" />
    {label}
  </button>
);

interface LayoutProps {
  user: any;
  onLogout: () => void;
}

export default function Layout({ user, onLogout }: LayoutProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'offers', label: 'All Offers', icon: Tag },
    { id: 'clicks', label: 'Clicks', icon: MousePointer2 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'wallet', label: 'Wallet', icon: WalletIcon },
    { id: 'admin', label: 'Admin', icon: ShieldCheck, adminOnly: true },
    { id: 'links', label: 'Link Management', icon: LinkIcon, adminOnly: true },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ].filter(item => !item.adminOnly || user.role === 'admin');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'offers':
        return <Offers />;
      case 'clicks':
        return <Clicks />;
      case 'wallet':
        return <Wallet />;
      case 'links':
        if (user.role !== 'admin') return <Dashboard />;
        return <LinkManagement />;
      case 'admin':
        if (user.role !== 'admin') return <Dashboard />;
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
            <div className="p-6 bg-white rounded-full shadow-sm">
              <ShieldCheck className="w-12 h-12 text-[#5D5FEF]" />
            </div>
            <p className="text-xl font-medium">Admin Panel</p>
            <p className="text-sm">Welcome to the management area for {activeTab}.</p>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
            <div className="p-6 bg-white rounded-full shadow-sm">
              <Settings className="w-12 h-12 text-gray-200 animate-spin-slow" />
            </div>
            <p className="text-xl font-medium">Coming Soon</p>
            <p className="text-sm">The {activeTab} module is currently under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#F4F7FE] overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={cn(
        "bg-[#0B0D17] text-white transition-all duration-300 flex flex-col z-20",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center">
          <div className="w-8 h-8 bg-[#5D5FEF] rounded-lg flex items-center justify-center mr-3 shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          {isSidebarOpen && <span className="text-xl font-bold tracking-wider">dealeraff</span>}
        </div>

        <nav className="flex-1 mt-4 overflow-y-auto scrollbar-hide">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={isSidebarOpen ? item.label : ''}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
            />
          ))}
        </nav>

        <div className="mt-auto mb-6">
          <SidebarItem
            icon={LogOut}
            label={isSidebarOpen ? "Logout" : ""}
            onClick={onLogout}
          />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-[#FF6B00] flex items-center justify-between px-6 shadow-md text-white z-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors hidden sm:block">
              <Maximize2 className="w-5 h-5" />
            </button>
            <div className="hidden md:block text-xs">
              <p className="uppercase opacity-70 text-[10px] font-bold">Current Panel Time:</p>
              <p className="font-medium">Monday, April 6, 2026 at 16:29:52 GMT+8</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-white/10 rounded-full border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium">Server Online</span>
            </div>
            <button className="flex items-center space-x-1 p-2 hover:bg-white/10 rounded-lg transition-colors">
              <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-5 h-3 rounded-sm" />
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="h-8 w-px bg-white/20 mx-2"></div>
            <button className="flex items-center space-x-3 p-1 pl-3 hover:bg-white/10 rounded-full transition-colors">
              <div className="text-right hidden lg:block">
                <p className="text-xs font-bold leading-none">{user.name}</p>
                <p className="text-[10px] opacity-70 leading-none mt-1">Affiliate ID: {user.id}</p>
              </div>
              <div className="p-2 bg-[#007BFF] rounded-full shadow-lg">
                <User className="w-5 h-5" />
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

