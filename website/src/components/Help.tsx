import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, FileText, AlertCircle, ClipboardCheck } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [activeCategory, setActiveCategory] = useState('general');

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-green-50 to-slate-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#284b7d] via-[#4a6d94] to-[#b7d19d] p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                ✏️
              </div>
              <h1 className="text-white text-xl font-bold">المساعدة والدعم</h1>
            </div>
            <p className="text-blue-100 text-sm">الأسئلة الشائعة والمساعدة</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-br from-[#284b7d] to-[#1a3352] p-5 rounded-2xl text-white hover:from-[#1a3352] hover:to-[#284b7d] transition-all shadow-lg active:scale-95">
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">اتصل بنا</p>
          </button>
          <button className="bg-gradient-to-br from-[#b7d19d] to-[#9fb885] p-5 rounded-2xl text-white hover:from-[#9fb885] hover:to-[#b7d19d] transition-all shadow-lg active:scale-95">
            <MessageSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">واتساب</p>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border-2 border-[#b7d19d]/30">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory('general')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'general'
                  ? 'bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50'
              }`}
            >
              عام
            </button>
            <button
              onClick={() => setActiveCategory('booking')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'booking'
                  ? 'bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50'
              }`}
            >
              الحجز
            </button>
            <button
              onClick={() => setActiveCategory('payment')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50'
              }`}
            >
              الدفع
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-[#284b7d]" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {activeCategory === 'general' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز خدمة إدارية؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز خدمة من خلال الضغط على زر "حجز خدمة" في الشريط السفلي، ثم اختيار نوع الخدمة (استخراج وثائق، تصحيح أخطاء، مراجعة ملفات، ترجمة مستندات، أو استشارات إدارية) وملء التفاصيل المطلوبة.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي أنواع الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 5 أنواع من الخدمات الإدارية: استخراج وثائق (جميع أنواع الوثائق الرسمية)، تصحيح أخطاء (إصلاح الأخطاء في المستندات)، مراجعة ملفات (تدقيق شامل)، ترجمة مستندات (ترجمة معتمدة)، واستشارات إدارية (حلول متخصصة).</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني إلغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل الخدمات معتمدة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع خدماتنا معتمدة ومابقة للمعايير الحكومية. نعمل مع متخصصين محترفين لضمان دقة وصحة جميع الوثائق والخدمات المقدمة.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كم تستغرق معالجة الطلب؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">مدة المعالجة تختلف حسب نوع الخدمة: استخراج وثائق (2-5 أيام)، تصحيح أخطاء (3-7 أيام)، مراجعة ملفات (1-3 أيام)، ترجمة مستندات (3-10 أيام)، واستشارات إدارية (حسب الاتفاق).</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'booking' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما المستندات المطلوبة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">المستندات المطلوبة تختلف حسب الخدمة. سنرسل لك قائمة تفصيلية بالمستندات المطلوبة بعد تأكيد الحجز. عادةً نحتاج إلى صورة من الهوية الوطنية والمستندات ذات العلاقة.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكن تتبع حالة الطلب؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك متابعة حالة طلبك من خلال قسم "حجوزاتي" في التطبيق. ستتلقى إشعارات بأي تحديثات على حالة طلبك.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'payment' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:from-blue-100 hover:to-green-100 border border-[#b7d19d]/30 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي طرق الدفع المتاحة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#284b7d] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">حالياً نوفر الدفع النقدي عند استلام الخدمة أو الو��ائق. السعر النهائي يشمل جميع الخدمات وضريبة القيمة المضافة 15%.</p>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#284b7d]" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#284b7d]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@lebcorentreprises.shop</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#284b7d]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 123 789</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-[#284b7d]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="https://lebcorentreprises.site" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-[#284b7d] hover:text-[#b7d19d] font-medium hover:underline"
                >
                  lebcorentreprises.site
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-blue-100 to-green-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#284b7d] rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800 font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 6:00 م</span>
            </div>
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">مغلق</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-[#284b7d] via-[#4a6d94] to-[#b7d19d] rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl shadow-lg">
            ✏️
          </div>
          <p className="text-gray-800 font-medium mb-1">LEBCOR ENTREPRISES</p>
          <p className="text-sm text-gray-600">خدمات الملفات الإدارية</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}