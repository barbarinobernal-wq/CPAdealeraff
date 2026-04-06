import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Github, Chrome, XCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface AuthProps {
  onLogin: (user: any) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate API call with local storage as mock DB
    setTimeout(() => {
      const adminEmail = '890305@wty.com';
      const adminPassword = '890305@wty.com';

      if (isLogin) {
        // Check for hardcoded admin first
        if (email === adminEmail && password === adminPassword) {
          onLogin({ name: 'System Admin', email: adminEmail, id: '0001', role: 'admin' });
          setIsLoading(false);
          return;
        }

        // Regular Login Logic
        const users = JSON.parse(localStorage.getItem('dealeraff_mock_db') || '[]');
        const foundUser = users.find((u: any) => u.email === email && u.password === password);
        if (foundUser) {
          onLogin(foundUser);
        } else {
          setError('Invalid email or password. Have you registered yet?');
        }
      } else {
        // Registration Logic
        const users = JSON.parse(localStorage.getItem('dealeraff_mock_db') || '[]');
        const userExists = users.some((u: any) => u.email === email) || email === adminEmail;
        if (userExists) {
          setError('This email is already registered. Please login.');
        } else {
          const newUser = { name, email, password, id: Math.floor(1000 + Math.random() * 9000).toString() };
          users.push(newUser);
          localStorage.setItem('dealeraff_mock_db', JSON.stringify(users));
          onLogin(newUser);
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
      >
        <div className="p-8 md:p-12">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-[#5D5FEF] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#5D5FEF]/30">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">dealeraff</h1>
            <p className="text-gray-400 text-sm mt-2">Professional CPA Network Portal</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
            <button 
              onClick={() => { setIsLogin(true); setError(''); }}
              className={cn(
                "flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200",
                isLogin ? "bg-white text-[#5D5FEF] shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              Login
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(''); }}
              className={cn(
                "flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200",
                !isLogin ? "bg-white text-[#5D5FEF] shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs font-bold text-red-500 flex items-center"
              >
                <XCircle className="w-4 h-4 mr-2 shrink-0" />
                {error}
              </motion.div>
            )}
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1"
                >
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      required={!isLogin}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 focus:border-[#5D5FEF] transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 focus:border-[#5D5FEF] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Password</label>
                {isLogin && <button type="button" className="text-[10px] font-bold text-[#5D5FEF] hover:underline">Forgot Password?</button>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 focus:border-[#5D5FEF] transition-all"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={cn(
                "w-full py-4 bg-[#5D5FEF] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#5D5FEF]/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]",
                isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-[#4A4CCF]"
              )}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <span className="relative px-4 bg-white text-xs text-gray-400 font-medium uppercase tracking-wider">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Chrome className="w-5 h-5 text-red-500" />
                <span className="text-xs font-bold text-gray-600">Google</span>
              </button>
              <button className="flex items-center justify-center space-x-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Github className="w-5 h-5 text-gray-900" />
                <span className="text-xs font-bold text-gray-600">GitHub</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500">
            By continuing, you agree to our <button className="font-bold text-gray-700 hover:underline">Terms of Service</button> and <button className="font-bold text-gray-700 hover:underline">Privacy Policy</button>.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
