import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, Shield, FileText, Phone, CheckCircle2 } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!agreedToTerms) {
      setError('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#284b7d] via-slate-100 to-[#b7d19d] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-white hover:text-[#b7d19d] flex items-center gap-2 transition-all bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 border-2 border-white/30 hover:bg-white/30 shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
          <span className="font-medium">رجوع</span>
        </button>
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-[#284b7d] via-[#4a6d94] to-[#b7d19d] rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/20">
                <span className="text-6xl">✏️</span>
              </div>
            </div>
          </div>
          <h2 className="text-white text-3xl font-bold mb-3 drop-shadow-lg">إنشاء حساب جديد</h2>
          <p className="text-white/90 text-lg drop-shadow-md">انضم إلى LEBCOR ENTREPRISES</p>
          <p className="text-white/80 text-sm mt-2 drop-shadow-md">خدمات الملفات الإدارية الاحترافية</p>
        </div>

        {/* SignUp Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-white/50">
          <div className="mb-6 text-center">
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#284b7d] to-[#b7d19d] bg-clip-text text-transparent mb-2">
              ابدأ رحلتك معنا
            </h3>
            <p className="text-gray-600 text-sm">املأ البيانات التالية لإنشاء حسابك</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-300 rounded-2xl p-4 animate-fade-in shadow-md">
                <div className="flex items-center gap-2 text-red-700">
                  <Shield className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              </div>
            )}

            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-[#284b7d]" />
                الاسم الكامل
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أحمد محمد العلي"
                className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 shadow-sm"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#284b7d]" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@lebcorentreprises.shop"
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
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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
              <p className="text-xs text-gray-500 mt-1 mr-1">يجب أن تكون 6 أحرف على الأقل</p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#284b7d]" />
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••"
                  className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 pr-12 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#284b7d] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-5 h-5 text-[#b7d19d] border-gray-300 rounded focus:ring-[#b7d19d] mt-0.5 cursor-pointer"
                />
                <span className="text-sm text-gray-700 flex-1">
                  أوافق على{' '}
                  <button
                    type="button"
                    onClick={onTerms}
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold hover:underline transition-colors"
                  >
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button
                    type="button"
                    onClick={onPrivacy}
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold hover:underline transition-colors"
                  >
                    سياسة الخصوصية
                  </button>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-xl py-4 transition-all shadow-xl hover:shadow-2xl font-semibold text-lg transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>إنشاء حساب</span>
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-600 text-sm">
              لديك حساب بالفعل؟{' '}
              <button 
                onClick={onBack}
                className="text-[#b7d19d] hover:text-[#284b7d] font-semibold transition-colors hover:underline" 
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>

        {/* Security Note */}
        <div className="mt-6 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-2xl p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
            <div className="text-sm text-white">
              <p className="font-bold mb-1 flex items-center gap-2">
                <span>🔒</span>
                <span>بياناتك آمنة معنا</span>
              </p>
              <p className="text-white/90 text-xs leading-relaxed">
                نحن نحترم خصوصيتك ونحمي معلوماتك الشخصية بأعلى معايير الأمان والتشفير.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-xl p-3 text-center">
            <FileText className="w-6 h-6 text-white mx-auto mb-1" />
            <p className="text-white text-xs font-medium">خدمات احترافية</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-xl p-3 text-center">
            <Phone className="w-6 h-6 text-white mx-auto mb-1" />
            <p className="text-white text-xs font-medium">دعم فني 24/7</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-xs drop-shadow-md">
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
