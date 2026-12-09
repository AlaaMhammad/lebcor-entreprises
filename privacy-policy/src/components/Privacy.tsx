import { Shield, Eye, Lock, Database, UserCheck, FileText, Mail, Phone, Globe } from 'lucide-react';

export function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-green-50 to-slate-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={() => window.history.back()}
          className="text-gray-600 hover:text-[#284b7d]"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-100 to-green-100 rounded-lg p-4">
            <p className="text-sm text-[#284b7d]">
              <strong>آخر تحديث:</strong> 5 فبراير 2026
            </p>
            <p className="text-sm text-gray-700 mt-2">
              نحن في LEBCOR ENTREPRISES نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>العنوان لتسليم الوثائق</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تفاصيل الخدمات المحجوزة</li>
                <li>نوع الوثائق المطلوبة</li>
                <li>التاريخ والوقت المحدد</li>
                <li>سجل الطلبات السابقة</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. كيف نستخدم بياناتك</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تنفيذ وإدارة طلبات الخدمات الإدارية</li>
              <li>التواصل معك بشأن طلباتك والتحديثات</li>
              <li>تحسين خدماتنا وتجربة المستخدم</li>
              <li>إرسال العروض الخاصة (يمكنك إلغاء الاشتراك في أي وقت)</li>
              <li>ضمان الأمان ومنع الاحتيال</li>
              <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. مشاركة البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>الموظفون المختصون:</strong> لمعالجة طلباتك الإدارية</li>
              <li><strong>مقدمي الخدمات:</strong> مثل خدمات التوصيل والدفع</li>
              <li><strong>الجهات القانونية:</strong> عند الطلب القانوني أو لحماية حقوقنا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نتخذ إجراءات أمنية صارمة لحماية بياناتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تشفير البيانات أثناء النقل والتخزين</li>
              <li>التخزين المحلي الآمن في جهازك (localStorage)</li>
              <li>وصول محدود للبيانات الشخصية</li>
              <li>مراجعة دورية لإجراءات الأمان</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>الوصول إلى بياناتك الشخصية وتحديثها</li>
              <li>حذف حسابك وجميع بياناتك</li>
              <li>سحب موافقتك على معالجة البيانات</li>
              <li>تقديم شكوى بشأن كيفية معالجة بياناتك</li>
              <li>إلغاء الاشتراك من الرسائل التسويقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. ملفات تعريف الارتباط (Cookies)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم localStorage لحفظ تفضيلاتك وتسهيل تجربتك. يمكنك مسح هذه البيانات من خلال إعدادات المتصفح أو حذف حسابك من التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. سرية المعلومات الإدارية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نتعامل مع جميع وثائقك ومستنداتك بسرية تامة. فريقنا ملتزم بحماية خصوصيتك ولا يحق لهم مشاركة أي معلومات إلا بموافقتك الصريحة أو حسب القانون.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا موجهة للأشخاص الذين تبلغ أعمارهم 18 عاماً فما فوق. لا نجمع عمداً معلومات من الأطفال دون سن 18 عاماً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. التغييرات على السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-[#b7d19d] rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> privacy@lebcorentreprises.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 789</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> lebcorentreprises.site</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              LEBCOR ENTREPRISES - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
