import { ServiceType } from '../App';
import { FileText, AlertCircle, ClipboardCheck, Languages, HelpCircle, Check, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'home-meals' as ServiceType,
      name: 'استخراج وثائق',
      description: 'استخراج جميع أنواع الوثائق الإدارية والرسمية',
      icon: FileText,
      color: 'from-[#284b7d] via-[#3d5f8f] to-[#b7d19d]',
      bgPattern: 'from-[#284b7d]/10 to-[#b7d19d]/20',
      features: ['وثائق هوية', 'شهادات رسمية', 'مستندات قانونية'],
      price: 'من 150 ر.س'
    },
    {
      id: 'party-catering' as ServiceType,
      name: 'تصحيح الأخطاء',
      description: 'تصحيح الأخطاء في الوثائق والمستندات الإدارية',
      icon: AlertCircle,
      color: 'from-[#b7d19d] via-[#9fb885] to-[#284b7d]',
      bgPattern: 'from-[#b7d19d]/20 to-[#284b7d]/10',
      features: ['تصحيح بيانات', 'تحديث معلومات', 'إصلاح أخطاء'],
      price: 'من 200 ر.س'
    },
    {
      id: 'cooking-classes' as ServiceType,
      name: 'مراجع�� ملفات',
      description: 'مراجعة شاملة لملفاتك الإدارية وتدقيقها',
      icon: ClipboardCheck,
      color: 'from-[#284b7d] via-[#b7d19d] to-[#5273a1]',
      bgPattern: 'from-[#284b7d]/10 to-[#b7d19d]/20',
      features: ['تدقيق شامل', 'كشف أخطاء', 'تقرير مفصل'],
      price: 'من 250 ر.س'
    },
    {
      id: 'event-food' as ServiceType,
      name: 'ترجمة مستندات',
      description: 'ترجمة معتمدة لجميع أنواع المستندات الإدارية',
      icon: Languages,
      color: 'from-[#b7d19d] via-[#c2d9ad] to-[#284b7d]',
      bgPattern: 'from-[#b7d19d]/20 to-[#284b7d]/10',
      features: ['ترجمة معتمدة', 'لغات متعددة', 'تسليم سريع'],
      price: 'من 300 ر.س'
    },
    {
      id: 'healthy-meals' as ServiceType,
      name: 'استشارات إدارية',
      description: 'استشارات متخصصة في الإجراءات الإدارية والقانونية',
      icon: HelpCircle,
      color: 'from-[#284b7d] via-[#476d9c] to-[#b7d19d]',
      bgPattern: 'from-[#284b7d]/10 to-[#b7d19d]/20',
      features: ['استشارة مباشرة', 'حلول عملية', 'متابعة مستمرة'],
      price: 'من 180 ر.س'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-green-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#1a3352] rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">✏️</span>
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">اختر خدمتك المفضلة</h1>
            <p className="text-sm text-gray-600">اختر الخدمة المناسبة لاحتياجاتك</p>
          </div>
        </div>
      </div>

      {/* Services List - Full Width Cards */}
      <div className="space-y-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-98 group border-2 border-[#284b7d]/20 hover:border-[#284b7d]/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Gradient Section */}
              <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <pattern id={`pattern-${service.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white" opacity="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill={`url(#pattern-${service.id})`} />
                  </svg>
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <div className="text-right flex-1">
                      <h3 className="font-bold text-xl text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <ArrowRight className="w-6 h-6 text-white flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Bottom White Section */}
              <div className={`p-5 bg-gradient-to-br ${service.bgPattern}`}>
                {/* Features */}
                <div className="grid grid-cols-1 gap-2.5 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#b7d19d]/30 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-[#284b7d]" />
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-[#284b7d]/20">
                  <div className="text-[#284b7d] font-bold text-lg">{service.price}</div>
                  <div className={`bg-gradient-to-r ${service.color} text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-md group-hover:shadow-lg transition-shadow`}>
                    احجز الآن
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-lg border-2 border-[#284b7d]/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#1a3352] rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1.5 text-lg">عرض خاص للعملاء الجدد!</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              احصل على خصم <span className="text-[#284b7d] font-bold">15%</span> على أول حجز لك مع LEBCOR ENTREPRISES! خدمات إدارية احترافية وموثوقة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}