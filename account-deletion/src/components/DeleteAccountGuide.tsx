import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/0c795c4626861f294f8f9ebbc0db3722c5bf7ef5.png";
import step2Image from "figma:asset/6cd4fa687a510bd3520ef9ce94c5a1ec288b5f04.png";
import step3Image from "figma:asset/bb367af03361db2baa7afd55eb386fa2b10db7ba.png";
import logoImage from "figma:asset/413ddb3ed87c76ab636674aca9184261886ba025.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (أيقونة المستخدم باللون الرمادي-الأزرق في أقصى اليسار من شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة الحساب، ستجد عدة أقسام: "معلومات الحساب"، "الدعم والمساعدة"، و"الشروط والسياسات". قم بالتمرير للأسفل حتى تصل إلى "منطقة الخطر" باللون الأحمر الفاتح، وستجد زر "حذف الحساب" مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة "تحذير حذف الحساب" تسألك: "هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء". اقرأ التحذير جيداً، ثم اضغط على زر "حذف الحساب" الأحمر لتأكيد الحذف النهائي.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(to bottom, #e8f4f8, #f0f9f4)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #4a7c9e, #5a9bb3, #6bb89f, #7fc98e)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="LEBCOR ENTREPRISES Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">LEBCOR ENTREPRISES ✏️</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-2xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffe8e8, #fff5f5)', borderRight: '4px solid #ef4444' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#dc2626' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#991b1b' }}>تحذير هام</h3>
            <p style={{ color: '#991b1b' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي من LEBCOR ENTREPRISES.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '1px solid #d1e7f0' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #5a9bb3, #6bb89f)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#5a9bb3' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(to bottom right, #f0f9fc, #e8f4f8)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#5a9bb3' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}