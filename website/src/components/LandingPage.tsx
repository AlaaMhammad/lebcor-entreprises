import { useState } from 'react';
import { 
  FileText, 
  Shield, 
  Clock, 
  Star, 
  Download, 
  Mail, 
  Phone, 
  CheckCircle, 
  Users, 
  Award,
  ChevronRight,
  Menu,
  X,
  ExternalLink,
  MessageCircle,
  BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
  onBlog: () => void;
  onContact: () => void;
}

export function LandingPage({ onLogin, onBlog, onContact }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const testimonials = [
    {
      name: 'أحمد العلي',
      role: 'صاحب شركة تجارية',
      rating: 5,
      comment: 'خدمة ممتازة وسريعة! ساعدوني في استخراج جميع التراخيص التجارية بدون أي تعقيدات. فريق محترف جداً وأنصح بالتعامل معهم.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'فاطمة محمد',
      role: 'مديرة مشاريع',
      rating: 5,
      comment: 'أفضل خدمة إدارية تعاملت معها! وفروا علي الكثير من الوقت والجهد في تصحيح أخطاء الملفات الإدارية. شكراً لكم على الاحترافية.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'خالد السعيد',
      role: 'رائد أعمال',
      rating: 5,
      comment: 'خدمة رائعة وموثوقة! استخدمت خدمة الترجمة والمراجعة للمستندات الإدارية وكانت النتيجة ممتازة. سرعة في الإنجاز ودقة عالية.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    }
  ];

  const services = [
    {
      icon: FileText,
      title: 'استخراج وثائق',
      description: 'نساعدك في استخراج جميع الوثائق والمستندات الإدارية الرسمية بسرعة وكفاءة عالية'
    },
    {
      icon: Shield,
      title: 'تصحيح أخطاء',
      description: 'فريقنا المتخصص يراجع ويصحح جميع الأخطاء في ملفاتك الإدارية بدقة واحترافية'
    },
    {
      icon: CheckCircle,
      title: 'مراجعة ملفات',
      description: 'مراجعة شاملة لجميع ملفاتك الإدارية للتأكد من صحتها واكتمالها قبل التقديم'
    },
    {
      icon: Award,
      title: 'ترجمة مستندات',
      description: 'ترجمة معتمدة لجميع المستندات الإدارية بجودة عالية ودقة لغوية احترافية'
    },
    {
      icon: Users,
      title: 'استشارات إدارية',
      description: 'استشارات متخصصة في جميع الإجراءات الإدارية والقانونية لمساعدتك في اتخاذ القرارات الصحيحة'
    },
    {
      icon: Clock,
      title: 'خدمة سريعة',
      description: 'نلتزم بتقديم خدماتنا في أسرع وقت ممكن مع الحفاظ على أعلى معايير الجودة'
    }
  ];

  const stats = [
    { number: '5000+', label: 'عميل راضٍ' },
    { number: '15000+', label: 'وثيقة مُنجزة' },
    { number: '98%', label: 'نسبة النجاح' },
    { number: '24/7', label: 'دعم متواصل' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50" dir="rtl">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-3xl">✏️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#284b7d] to-[#b7d19d] bg-clip-text text-transparent">
                  LEBCOR ENTREPRISES
                </h1>
                <p className="text-xs text-gray-600">خدمات الملفات الإدارية</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-gray-700 hover:text-[#284b7d] font-medium transition-colors">الرئيسية</a>
              <a href="#services" className="text-gray-700 hover:text-[#284b7d] font-medium transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#284b7d] font-medium transition-colors">آراء العملاء</a>
              <button onClick={onBlog} className="text-gray-700 hover:text-[#284b7d] font-medium transition-colors flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                المدونة
              </button>
              <button onClick={onContact} className="text-gray-700 hover:text-[#284b7d] font-medium transition-colors">تواصل معنا</button>
              <button
                onClick={onLogin}
                className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 space-y-3">
              <a href="#home" className="block text-gray-700 hover:text-[#284b7d] font-medium py-2">الرئيسية</a>
              <a href="#services" className="block text-gray-700 hover:text-[#284b7d] font-medium py-2">الخدمات</a>
              <a href="#testimonials" className="block text-gray-700 hover:text-[#284b7d] font-medium py-2">آراء العملاء</a>
              <button onClick={onBlog} className="block w-full text-right text-gray-700 hover:text-[#284b7d] font-medium py-2">المدونة</button>
              <button onClick={onContact} className="block w-full text-right text-gray-700 hover:text-[#284b7d] font-medium py-2">تواصل معنا</button>
              <button
                onClick={onLogin}
                className="w-full bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-6 py-2.5 rounded-xl font-semibold"
              >
                تسجيل الدخول
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#284b7d]/10 to-[#b7d19d]/10"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-gradient-to-r from-[#284b7d]/20 to-[#b7d19d]/20 rounded-full px-4 py-2 mb-6">
                <p className="text-[#284b7d] font-semibold text-sm">✨ الحل الأمثل للخدمات الإدارية</p>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                خدمات إدارية
                <span className="block bg-gradient-to-r from-[#284b7d] to-[#b7d19d] bg-clip-text text-transparent">
                  احترافية وسريعة
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                نوفر لك جميع الخدمات الإدارية من استخراج وثائق، تصحيح أخطاء، مراجعة ملفات، ترجمة مستندات، واستشارات إدارية متخصصة بكفاءة وسرعة عالية.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span>ابدأ الآن</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onContact}
                  className="border-2 border-[#284b7d] text-[#284b7d] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#284b7d] hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>تواصل معنا</span>
                </button>
              </div>

              {/* Developed By Badge */}
              <div className="mt-8 p-4 bg-white/80 backdrop-blur-sm rounded-xl border-2 border-gray-200 shadow-md">
                <p className="text-sm text-gray-600 mb-2">تم التطوير بواسطة:</p>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#284b7d] hover:text-[#b7d19d] font-semibold transition-colors group"
                >
                  <span className="text-lg">Hoska Dev</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <p className="text-xs text-gray-500 mt-1">شركة رائدة في تطوير الحلول التقنية</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-3xl blur-3xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=600&fit=crop"
                alt="خدمات إدارية"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200">
                <h3 className="text-4xl font-bold bg-gradient-to-r from-[#284b7d] to-[#b7d19d] bg-clip-text text-transparent mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              خدماتنا المتميزة
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نقدم مجموعة شاملة من الخدمات الإدارية الاحترافية لتلبية جميع احتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#b7d19d] transform hover:-translate-y-2"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              آراء وتقييمات عملائنا الكرام الذين وثقوا بخدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-[#b7d19d]"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Download className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            حمّل التطبيق الآن
          </h2>
          <p className="text-xl mb-10 text-white/90">
            احصل على خدماتنا مباشرة من هاتفك المحمول بكل سهولة
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-white text-[#284b7d] px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all flex items-center justify-center gap-3 group"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <div className="text-right">
                <p className="text-xs">متوفر على</p>
                <p className="font-bold">App Store</p>
              </div>
            </a>

            <a
              href="#"
              className="bg-white text-[#284b7d] px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all flex items-center justify-center gap-3 group"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <div className="text-right">
                <p className="text-xs">متوفر على</p>
                <p className="font-bold">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-xl flex items-center justify-center">
                  <span className="text-2xl">✏️</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">LEBCOR</h3>
                  <p className="text-xs text-gray-400">ENTREPRISES</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                نقدم أفضل الخدمات الإدارية المتخصصة بكفاءة واحترافية عالية
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-gray-400 hover:text-white transition-colors">الرئيسية</a>
                <a href="#services" className="block text-gray-400 hover:text-white transition-colors">الخدمات</a>
                <button onClick={onBlog} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
                <button onClick={onContact} className="block text-gray-400 hover:text-white transition-colors">تواصل معنا</button>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:support@lebcorentreprises.shop" className="hover:text-white transition-colors">
                    support@lebcorentreprises.shop
                  </a>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span>+966 555 123 789</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">تم التطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mb-4"
              >
                <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-xl p-4 hover:shadow-lg transition-all">
                  <p className="font-bold text-lg mb-1">Hoska Dev</p>
                  <p className="text-xs text-white/90">شركة تطوير حلول تقنية</p>
                </div>
              </a>
              <div className="flex gap-3">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2026 LEBCOR ENTREPRISES - جميع الحقوق محفوظة | 
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#b7d19d] hover:text-white transition-colors mr-1">
                Developed by Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
