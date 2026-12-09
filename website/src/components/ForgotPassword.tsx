import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, ArrowLeft, Shield } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setIsSubmitted(true);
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
          {!isSubmitted ? (
            <>
              <h2 className="text-white text-3xl font-bold mb-3 drop-shadow-lg">نسيت كلمة المرور؟</h2>
              <p className="text-white/90 text-lg drop-shadow-md">لا تقلق، سنساعدك في استعادتها</p>
            </>
          ) : (
            <>
              <h2 className="text-white text-3xl font-bold mb-3 drop-shadow-lg">تم الإرسال بنجاح!</h2>
              <p className="text-white/90 text-lg drop-shadow-md">تحقق من بريدك الإلكتروني</p>
            </>
          )}
        </div>

        {/* Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-white/50">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Info Box */}
              <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-[#b7d19d] rounded-2xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#284b7d] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700 leading-relaxed">
                    أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً آمناً لإعادة تعيين كلمة المرور الخاصة بك.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#284b7d]" />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@lebcorentreprises.shop"
                  className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-xl py-4 transition-all shadow-xl hover:shadow-2xl font-semibold text-lg transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                <span>إرسال رابط إعادة التعيين</span>
              </button>
            </form>
          ) : (
            <div className="text-center space-y-6">
              {/* Success Icon */}
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center shadow-xl border-4 border-green-300">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">تم إرسال الرابط!</h3>
                <p className="text-gray-600 leading-relaxed">
                  تحقق من بريدك الإلكتروني{' '}
                  <span className="font-semibold text-[#284b7d]">{email}</span>
                  {' '}واتبع التعليمات لإعادة تعيين كلمة المرور.
                </p>
              </div>

              {/* Warning Box */}
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-xl p-4">
                <p className="text-sm text-amber-800 leading-relaxed">
                  <strong className="font-semibold">لم تستلم البريد؟</strong>
                  <br />
                  تحقق من مجلد الرسائل غير المرغوب فيها أو انتظر بضع دقائق وحاول مرة أخرى.
                </p>
              </div>

              <button
                onClick={onBack}
                className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-xl py-4 transition-all shadow-xl hover:shadow-2xl font-semibold text-lg transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>العودة لتسجيل الدخول</span>
              </button>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-white/90 text-sm drop-shadow-md">
            تحتاج مساعدة؟{' '}
            <a 
              href="mailto:support@lebcorentreprises.shop" 
              className="text-[#b7d19d] hover:text-white font-semibold hover:underline transition-colors"
            >
              تواصل معنا
            </a>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-4 text-center">
          <p className="text-white/70 text-xs drop-shadow-md">
            © 2026 LEBCOR ENTREPRISES - جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </div>
  );
}
