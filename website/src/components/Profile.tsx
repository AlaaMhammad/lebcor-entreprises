import { User } from '../App';
import { UserCircle, HelpCircle, ArrowLeft, LogOut, Settings, FileText, Shield, Trash2 } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-green-50 to-slate-50 p-4 pb-24" dir="rtl">
      {/* Compact Profile Header */}
      <div className="mb-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 relative overflow-hidden border-2 border-[#b7d19d]/30 shadow-lg">
          {/* Decorative circles */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full opacity-20 blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#b7d19d] to-[#284b7d] rounded-full opacity-20 blur-2xl"></div>
          
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-2xl blur-md opacity-50"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-20 h-20 rounded-2xl border-3 border-white/50 object-cover"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full p-2 border-2 border-white text-xl">
                ✏️
              </div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-gray-800 mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm mb-3">{user.email}</p>
              <div className="flex gap-2">
                <div className="bg-gradient-to-r from-blue-100 to-green-100 px-3 py-1 rounded-full">
                  <span className="text-xs text-[#284b7d] font-medium">عضو مميز</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3">
        {/* Account Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-[#b7d19d]/30">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">حسابي</h3>
          <div className="space-y-1">
            <button
              onClick={onAccountInfo}
              className="w-full flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center group-hover:from-[#284b7d] group-hover:to-[#b7d19d] transition-colors">
                  <UserCircle className="w-5 h-5 text-[#284b7d] group-hover:text-white" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">معلومات الحساب</p>
                  <p className="text-xs text-gray-500">عرض وتعديل بياناتك</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#284b7d] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Support Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-[#b7d19d]/30">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">الدعم والمساعدة</h3>
          <div className="space-y-1">
            <button
              onClick={onHelp}
              className="w-full flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center group-hover:from-[#284b7d] group-hover:to-[#b7d19d] transition-colors">
                  <HelpCircle className="w-5 h-5 text-[#284b7d] group-hover:text-white" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">المساعدة والدعم</p>
                  <p className="text-xs text-gray-500">الأسئلة الشائعة والمساعدة</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#284b7d] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Legal Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-[#b7d19d]/30">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">الشروط والسياسات</h3>
          <div className="space-y-1">
            <button
              onClick={onPrivacy}
              className="w-full flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center group-hover:from-[#284b7d] group-hover:to-[#b7d19d] transition-colors">
                  <Shield className="w-5 h-5 text-[#284b7d] group-hover:text-white" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">سياسة الخصوصية</p>
                  <p className="text-xs text-gray-500">كيف نحمي بياناتك</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#284b7d] group-hover:-translate-x-1 transition-all" />
            </button>

            <button
              onClick={onTerms}
              className="w-full flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center group-hover:from-[#284b7d] group-hover:to-[#b7d19d] transition-colors">
                  <FileText className="w-5 h-5 text-[#284b7d] group-hover:text-white" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">شروط الاستخدام</p>
                  <p className="text-xs text-gray-500">اطلع على شروطنا</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#284b7d] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-red-200">
          <h3 className="text-red-600 text-sm font-bold mb-3 px-2">منطقة الخطر</h3>
          <div className="space-y-1">
            <button
              onClick={onDeleteAccount}
              className="w-full flex items-center justify-between p-4 hover:bg-red-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-right">
                  <p className="text-red-700 font-medium">حذف الحساب</p>
                  <p className="text-xs text-red-500">حذف الحساب نهائياً</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-red-400 group-hover:text-red-600 group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-2xl p-5 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      {/* App Version */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">LEBCOR ENTREPRISES v1.0.0</p>
        <p className="text-xs text-gray-400 mt-1">جميع الحقوق محفوظة © 2026</p>
      </div>
    </div>
  );
}
