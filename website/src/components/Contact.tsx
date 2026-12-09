import { useState } from 'react';
import { ChevronRight, Mail, Phone, MapPin, Send, CheckCircle, ExternalLink, Clock, MessageCircle } from 'lucide-react';

interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال النموذج
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white py-6 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-4"
          >
            <ChevronRight className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </button>
          <div className="flex items-center gap-3">
            <MessageCircle className="w-10 h-10" />
            <div>
              <h1 className="text-3xl font-bold">تواصل معنا</h1>
              <p className="text-white/90">نحن هنا للإجابة على جميع استفساراتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Info Cards */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">البريد الإلكتروني</h3>
              </div>
              <a href="mailto:support@lebcorentreprises.shop" className="text-[#284b7d] hover:text-[#b7d19d] transition-colors">
                support@lebcorentreprises.shop
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">الهاتف</h3>
              </div>
              <a href="tel:+966555123789" className="text-[#284b7d] hover:text-[#b7d19d] transition-colors">
                +966 555 123 789
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">ساعات العمل</h3>
              </div>
              <div className="space-y-1 text-gray-700">
                <p>الأحد - الخميس: 9 صباحاً - 6 مساءً</p>
                <p>الجمعة - السبت: مغلق</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">الموقع</h3>
              </div>
              <p className="text-gray-700">
                المملكة العربية السعودية<br />
                الرياض
              </p>
            </div>

            {/* Hoska Dev Badge */}
            <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-bold mb-3">تم التطوير بواسطة</h3>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-lg">Hoska Dev</p>
                      <p className="text-sm text-white/90">شركة تطوير حلول تقنية</p>
                    </div>
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </a>
              <p className="text-sm text-white/80 mt-3">
                خبراء في بناء التطبيقات الويب والموبايل
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
              {!isSubmitted ? (
                <>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">أرسل لنا رسالة</h2>
                  <p className="text-gray-600 mb-8">
                    املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الاسم الكامل *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="أحمد محمد"
                          className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          البريد الإلكتروني *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="example@email.com"
                          className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          رقم الجوال *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+966 555 123 456"
                          className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700"
                        />
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الموضوع *
                        </label>
                        <select
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700"
                        >
                          <option value="">اختر الموضوع</option>
                          <option value="استخراج وثائق">استخراج وثائق</option>
                          <option value="تصحيح أخطاء">تصحيح أخطاء</option>
                          <option value="مراجعة ملفات">مراجعة ملفات</option>
                          <option value="ترجمة مستندات">ترجمة مستندات</option>
                          <option value="استشارات إدارية">استشارات إدارية</option>
                          <option value="استفسار عام">استفسار عام</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الرسالة *
                      </label>
                      <textarea
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="اكتب رسالتك هنا..."
                        className="w-full bg-gradient-to-r from-blue-50 to-green-50 rounded-xl py-4 px-4 border-2 border-[#b7d19d] focus:border-[#284b7d] focus:outline-none focus:ring-4 focus:ring-[#b7d19d]/30 transition-all text-gray-700 resize-none"
                      ></textarea>
                    </div>

                    {/* Privacy Notice */}
                    <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 border-2 border-[#b7d19d]">
                      <p className="text-sm text-gray-700">
                        🔒 نحن نحترم خصوصيتك. لن يتم مشاركة معلوماتك مع أي طرف ثالث.
                      </p>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#284b7d] via-[#4a6d94] to-[#b7d19d] hover:from-[#b7d19d] hover:via-[#4a6d94] hover:to-[#284b7d] text-white rounded-xl py-4 transition-all shadow-xl hover:shadow-2xl font-semibold text-lg transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>إرسال الرسالة</span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center shadow-xl border-4 border-green-300">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-4">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-600 mb-2 text-lg">
                    شكراً لتواصلك معنا يا <span className="font-semibold text-[#284b7d]">{formData.name}</span>
                  </p>
                  <p className="text-gray-600 mb-8">
                    سنتواصل معك على البريد الإلكتروني{' '}
                    <span className="font-semibold text-[#284b7d]">{formData.email}</span>
                    {' '}في أقرب وقت ممكن
                  </p>

                  <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-8 border-2 border-[#b7d19d]">
                    <h4 className="font-bold text-gray-900 mb-3">ماذا بعد؟</h4>
                    <ul className="text-sm text-gray-700 space-y-2 text-right">
                      <li>✅ سنراجع رسالتك خلال 24 ساعة</li>
                      <li>✅ سيتواصل معك فريقنا المتخصص</li>
                      <li>✅ سنقدم لك حلاً مخصصاً لاحتياجاتك</li>
                    </ul>
                  </div>

                  <button
                    onClick={onBack}
                    className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    العودة للرئيسية
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">لماذا تختار LEBCOR؟</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                ⚡
              </div>
              <h3 className="font-bold text-gray-900 mb-2">سرعة في الإنجاز</h3>
              <p className="text-gray-600 text-sm">نلتزم بتقديم خدماتنا في أسرع وقت ممكن</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                👨‍💼
              </div>
              <h3 className="font-bold text-gray-900 mb-2">فريق محترف</h3>
              <p className="text-gray-600 text-sm">خبراء متخصصون في المجال الإداري</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                💯
              </div>
              <h3 className="font-bold text-gray-900 mb-2">جودة مضمونة</h3>
              <p className="text-gray-600 text-sm">نضمن دقة واحترافية في جميع خدماتنا</p>
            </div>
          </div>
        </div>

        {/* Hoska Dev Promotion */}
        <div className="mt-16 bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">هل تحتاج لتطوير حل تقني مخصص؟</h3>
          <p className="text-xl mb-6 text-white/90">
            Hoska Dev تقدم خدمات تطوير تطبيقات الويب والموبايل بأحدث التقنيات
          </p>
          <a
            href="https://hoskadev.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#284b7d] px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            <span>زيارة موقع Hoska Dev</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2026 LEBCOR ENTREPRISES - جميع الحقوق محفوظة | 
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#b7d19d] hover:text-white transition-colors mr-1">
              Developed by Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
