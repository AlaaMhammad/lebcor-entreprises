import { ChevronRight, Calendar, User, Clock, ExternalLink, BookOpen, ArrowRight } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onArticle: (articleId: number) => void;
}

export function Blog({ onBack, onArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'دليلك الشامل لتطوير تطبيقات الويب الحديثة باستخدام React و TypeScript',
      excerpt: 'تعرف على أفضل الممارسات والأدوات لبناء تطبيقات ويب قوية وقابلة للتطوير مع React و TypeScript من خبراء Hoska Dev',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
      date: '2026-02-01',
      author: 'فريق Hoska Dev',
      readTime: '15 دقيقة',
      category: 'تطوير الويب'
    },
    {
      id: 2,
      title: 'كيف تحسّن أداء تطبيقات الويب: استراتيجيات متقدمة من Hoska Dev',
      excerpt: 'اكتشف أحدث تقنيات تحسين الأداء والسرعة في تطبيقات الويب التي نستخدمها في Hoska Dev لضمان تجربة مستخدم استثنائية',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
      date: '2026-01-25',
      author: 'فريق Hoska Dev',
      readTime: '12 دقيقة',
      category: 'تحسين الأداء'
    },
    {
      id: 3,
      title: 'أمان تطبيقات الويب: دليل عملي لحماية بيانات المستخدمين',
      excerpt: 'تعلم كيف تحمي تطبيقاتك من التهديدات الأمنية مع خبرة Hoska Dev في بناء حلول آمنة وموثوقة',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop',
      date: '2026-01-20',
      author: 'فريق Hoska Dev',
      readTime: '18 دقيقة',
      category: 'الأمان'
    }
  ];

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
            <BookOpen className="w-10 h-10" />
            <div>
              <h1 className="text-3xl font-bold">مدونة LEBCOR</h1>
              <p className="text-white/90">أحدث المقالات في عالم البرمجة والتطوير</p>
            </div>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">مقالات مميزة</h2>
          <p className="text-gray-600">بواسطة خبراء التطوير في Hoska Dev</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-200"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {article.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(article.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight">
                  {article.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <button
                    onClick={() => onArticle(article.id)}
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold flex items-center gap-1 group"
                  >
                    <span>اقرأ المزيد</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
