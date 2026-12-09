import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, FileText, Shield, ChevronRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onBack, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@lebcorentreprises.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#284b7d] via-slate-100 to-[#b7d19d] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#284b7d] via-[#b7d19d] to-[#1a3352] rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-[#284b7d] via-[#4a6d94] to-[#b7d19d] rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/20">
                <span className="text-7xl">✏️</span>
              </div>
            </div>
          </div>
          <h1 className="text-white mb-2 text-3xl font-bold drop-shadow-lg">LEBCOR ENTREPRISES</h1>
          <p className="text-white/90 text-lg drop-shadow-md">خدمات الملفات الإدارية المتخصصة</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-white/50">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#284b7d] to-[#b7d19d] bg-clip-text text-transparent mb-2">
              تسجيل الدخول
            </h2>
            <p className="text-gray-600 text-sm">ادخل إلى حسابك للوصول لخدماتك الإدارية</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-300 rounded-2xl p-4 animate-fade-in shadow-md">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#284b7d]" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@lebcorentreprises.shop"
                className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 shadow-sm"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#284b7d]" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 pr-12 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#284b7d] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#b7d19d] border-gray-300 rounded focus:ring-[#b7d19d] cursor-pointer" 
                />
                <span className="text-gray-700 group-hover:text-[#284b7d] transition-colors">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#284b7d] hover:text-[#b7d19d] font-semibold transition-colors hover:underline" 
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-xl py-4 transition-all shadow-xl hover:shadow-2xl font-semibold text-lg transform hover:scale-[1.02] active:scale-[0.98]"
            >
              تسجيل الدخول
            </button>
          </form>

          {/* Or Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 border-t-2 border-gradient-to-r from-[#284b7d] to-[#b7d19d]"></div>
            <span className="text-gray-500 text-sm font-medium">أو</span>
            <div className="flex-1 border-t-2 border-gradient-to-r from-[#b7d19d] to-[#284b7d]"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-4">
              ليس لديك حساب؟{' '}
              <button 
                onClick={onSignUp}
                className="text-[#b7d19d] hover:text-[#284b7d] font-semibold transition-colors hover:underline" 
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>

          {/* Policy Links */}
          <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={onPrivacy}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#284b7d] transition-colors"
            >
              <Shield className="w-3 h-3" />
              سياسة الخصوصية
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={onTerms}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#284b7d] transition-colors"
            >
              <FileText className="w-3 h-3" />
              شروط الاستخدام
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm drop-shadow-md">
            © 2026 LEBCOR ENTREPRISES - جميع الحقوق محفوظة
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}