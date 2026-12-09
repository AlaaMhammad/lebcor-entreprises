import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Twitter, Linkedin, Zap, TrendingUp } from 'lucide-react';

interface Article2Props {
  onBack: () => void;
}

export function Article2({ onBack }: Article2Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-4"
          >
            <ChevronRight className="w-5 h-5" />
            <span>العودة للمدونة</span>
          </button>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
          {/* Featured Image */}
          <div className="h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
              alt="تحسين الأداء"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>25 يناير 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>فريق Hoska Dev</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>12 دقيقة قراءة</span>
              </div>
              <span className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-4 py-1 rounded-full text-sm font-semibold">
                تحسين الأداء
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              كيف تحسّن أداء تطبيقات الويب: استراتيجيات متقدمة من Hoska Dev
            </h1>

            {/* Author Box */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 mb-8 border-2 border-[#b7d19d]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center text-2xl">
                  ⚡
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">بقلم فريق Hoska Dev</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    متخصصون في تحسين أداء التطبيقات وتجربة المستخدم
                  </p>
                  <a
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold text-sm flex items-center gap-1 transition-colors"
                  >
                    <span>تعرف على خدماتنا</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">المقدمة</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                في عصر السرعة والمنافسة الشديدة، أصبح أداء تطبيقات الويب عاملاً حاسماً في نجاح أي مشروع رقمي. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نؤمن بأن كل ميلي ثانية مهمة. الدراسات تشير إلى أن تأخير ثانية واحدة في تحميل الصفحة يمكن أن يؤدي إلى انخفاض بنسبة 7% في التحويلات. لهذا السبب، نضع تحسين الأداء في قلب استراتيجيتنا التطويرية.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-[#284b7d]" />
                  <h3 className="font-bold text-gray-900">إحصائيات مهمة:</h3>
                </div>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li>53% من المستخدمين يغادرون الموقع إذا استغرق التحميل أكثر من 3 ثوانٍ</li>
                  <li>تحسين بنسبة 0.1 ثانية في السرعة يزيد التحويلات بنسبة 8%</li>
                  <li>Google تعتبر سرعة الموقع عامل ترتيب رئيسي في نتائج البحث</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">لماذا يهم الأداء؟</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نرى تأثير الأداء على ثلاثة محاور رئيسية:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. تجربة المستخدم (UX)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                التطبيقات السريعة توفر تجربة سلسة وممتعة للمستخدم. المستخدمون يقدرون الاستجابة الفورية ويشعرون بالإحباط من التأخير. في مشاريعنا في Hoska Dev، نضمن أن يشعر المستخدم بالسرعة من اللحظة الأولى.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. تحسين محركات البحث (SEO)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Google ومحركات البحث الأخرى تفضل المواقع السريعة. Core Web Vitals أصبحت معياراً رسمياً للترتيب. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نحسن هذه المقاييس لضمان أفضل ظهور في نتائج البحث.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. معدلات التحويل</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                الأداء الأفضل يعني معدلات تحويل أعلى. كل تحسين في السرعة ينعكس مباشرة على النتائج التجارية. نحن في Hoska Dev نقيس ونحسن باستمرار لتحقيق أقصى عائد على الاستثمار.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">استراتيجيات تحسين الأداء من Hoska Dev</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. تحسين وقت التحميل الأولي</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                الانطباع الأول مهم! في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نركز على تقليل Time to First Byte (TTFB) من خلال:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>استخدام CDN:</strong> توزيع المحتوى جغرافياً لتقليل زمن الوصول</li>
                <li><strong>Server-Side Rendering (SSR):</strong> تصيير الصفحات على الخادم للتحميل الأسرع</li>
                <li><strong>Static Site Generation (SSG):</strong> توليد الصفحات الثابتة مسبقاً</li>
                <li><strong>تحسين استعلامات قاعدة البيانات:</strong> استخدام الفهرسة والـ Caching</li>
                <li><strong>ضغط الاستجابات:</strong> استخدام Gzip أو Brotli</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. تقسيم وتحميل الكود بذكاء</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                لا داعي لتحميل كل شيء مرة واحدة! نستخدم في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> تقنيات متقدمة:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// Code Splitting with React.lazy
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./Dashboard'));
const Reports = lazy(() => import('./Reports'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Suspense>
  );
}`}</pre>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                هذا النهج يقلل حجم الحزمة الأولية بشكل كبير، مما يحسن وقت التحميل الأولي. في Hoska Dev، نطبق Code Splitting على مستوى الصفحات والمكونات الكبيرة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. تحسين الصور والوسائط</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                الصور غالباً ما تشكل أكبر جزء من حجم الصفحة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نتبع استراتيجية شاملة:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>صيغ حديثة:</strong> WebP و AVIF للصور، WebM للفيديو</li>
                <li><strong>Lazy Loading:</strong> تحميل الصور عند الحاجة فقط</li>
                <li><strong>Responsive Images:</strong> تقديم أحجام مختلفة حسب الشاشة</li>
                <li><strong>ضغط ذكي:</strong> استخدام أدوات مثل ImageOptim و TinyPNG</li>
                <li><strong>Placeholder:</strong> عرض نسخ منخفضة الجودة أثناء التحميل</li>
              </ul>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// Modern Image Component
<picture>
  <source 
    srcset="image.avif" 
    type="image/avif" 
  />
  <source 
    srcset="image.webp" 
    type="image/webp" 
  />
  <img 
    src="image.jpg" 
    alt="Description" 
    loading="lazy"
    width="800"
    height="600"
  />
</picture>`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">4. التخزين المؤقت الذكي (Caching)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Caching هو أحد أقوى أدوات تحسين الأداء. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم استراتيجيات متعددة:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h4 className="font-bold text-gray-900 mb-3">مستويات الـ Caching:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li><strong>Browser Caching:</strong> تخزين الملفات الثابتة في المتصفح</li>
                  <li><strong>Service Workers:</strong> للعمل دون اتصال</li>
                  <li><strong>API Caching:</strong> تخزين استجابات API مؤقتاً</li>
                  <li><strong>Database Caching:</strong> استخدام Redis أو Memcached</li>
                  <li><strong>CDN Caching:</strong> تخزين على مستوى شبكة التوصيل</li>
                </ul>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">5. تحسين JavaScript و CSS</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                الكود النظيف والمحسّن يحدث فرقاً كبيراً. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نطبق:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Tree Shaking:</strong> إزالة الكود غير المستخدم</li>
                <li><strong>Minification:</strong> تصغير حجم الملفات</li>
                <li><strong>Critical CSS:</strong> تحميل CSS الأساسي inline</li>
                <li><strong>Defer و Async:</strong> تحميل السكريبتات بشكل غير محجوب</li>
                <li><strong>CSS-in-JS Optimization:</strong> استخدام مكتبات محسّنة</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">6. تحسين العرض والتصيير</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                نستخدم في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> تقنيات متقدمة لتحسين عملية التصيير:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// Using React.memo to prevent unnecessary re-renders
import { memo } from 'react';

const ExpensiveComponent = memo(({ data }) => {
  // Complex rendering logic
  return <div>{/* ... */}</div>;
});

// Using useMemo for expensive calculations
const MemoizedComponent = () => {
  const expensiveValue = useMemo(() => {
    return computeExpensiveValue(data);
  }, [data]);
  
  return <div>{expensiveValue}</div>;
};`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">7. المراقبة والقياس المستمر</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                "لا يمكنك تحسين ما لا تقيسه" - هذا شعارنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>. نستخدم أدوات متقدمة:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Lighthouse:</strong> تدقيق شامل للأداء</li>
                <li><strong>WebPageTest:</strong> اختبارات تفصيلية من مواقع جغرافية مختلفة</li>
                <li><strong>Chrome DevTools:</strong> تحليل الأداء في الوقت الفعلي</li>
                <li><strong>Real User Monitoring (RUM):</strong> قياس الأداء الفعلي للمستخدمين</li>
                <li><strong>Performance Budget:</strong> تحديد حدود الأداء المقبولة</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Core Web Vitals: المقاييس الأساسية</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نولي اهتماماً خاصاً لـ Core Web Vitals من Google:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h3 className="font-bold text-gray-900 mb-4">المقاييس الثلاثة الأساسية:</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-[#284b7d] mb-2">1. Largest Contentful Paint (LCP)</h4>
                    <p className="text-gray-700 text-sm">يقيس وقت تحميل أكبر عنصر مرئي. الهدف: أقل من 2.5 ثانية</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-[#284b7d] mb-2">2. First Input Delay (FID)</h4>
                    <p className="text-gray-700 text-sm">يقيس الاستجابة للتفاعل الأول. الهدف: أقل من 100 ميلي ثانية</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-[#284b7d] mb-2">3. Cumulative Layout Shift (CLS)</h4>
                    <p className="text-gray-700 text-sm">يقيس الاستقرار البصري. الهدف: أقل من 0.1</p>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">أدوات وتقنيات متقدمة</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. Edge Computing</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم Edge Functions لتقديم محتوى من أقرب نقطة للمستخدم:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Cloudflare Workers:</strong> تنفيذ الكود على الحافة</li>
                <li><strong>Vercel Edge Functions:</strong> للتطبيقات Next.js</li>
                <li><strong>AWS Lambda@Edge:</strong> للحلول المعقدة</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. Progressive Web Apps (PWA)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                PWA تجمع بين أفضل ما في الويب والتطبيقات الأصلية. في Hoska Dev، نبني PWA تتميز بـ:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li>العمل دون اتصال بالإنترنت</li>
                <li>التحميل الفوري حتى على الشبكات البطيئة</li>
                <li>إمكانية التثبيت على الشاشة الرئيسية</li>
                <li>إشعارات Push</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. HTTP/3 و QUIC</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                نستخدم في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> أحدث البروتوكولات لتحسين الاتصال:
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">دراسة حالة من Hoska Dev</h2>
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h3 className="font-bold text-gray-900 mb-4">مشروع تطبيق تجارة إلكترونية</h3>
                <p className="text-gray-700 mb-4">
                  قمنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> بتحسين أداء متجر إلكتروني كبير:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li>تقليل وقت التحميل من 8 ثوانٍ إلى 1.2 ثانية (85% تحسين)</li>
                  <li>تحسين LCP من 5.8 ثانية إلى 1.9 ثانية</li>
                  <li>تقليل حجم الحزمة من 3.2 MB إلى 450 KB</li>
                  <li>زيادة معدل التحويل بنسبة 42%</li>
                  <li>تحسين ترتيب Google بـ 15 موضع</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الخلاصة</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                تحسين أداء تطبيقات الويب ليس خياراً بل ضرورة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نجعل من الأداء أولوية في كل مشروع نعمل عليه. نستخدم أحدث التقنيات والأدوات لضمان أن تطبيقاتك تعمل بأفضل أداء ممكن.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                الأداء الجيد يعني مستخدمين سعداء، ترتيب أفضل في محركات البحث، ومعدلات تحويل أعلى. إذا كنت تريد الاستفادة من خبرتنا في تحسين أداء تطبيقك، <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">تواصل مع Hoska Dev</a> اليوم!
              </p>

              <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-2xl p-8 text-white mt-8">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">هل تطبيقك بطيء؟</h3>
                </div>
                <p className="mb-6 text-white/90 text-lg">
                  دع فريق Hoska Dev يحلل تطبيقك ويقدم لك خطة شاملة لتحسين الأداء بشكل جذري!
                </p>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#284b7d] px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all"
                >
                  <span>احصل على استشارة مجانية</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">شارك المقال</h3>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  <Twitter className="w-4 h-4" />
                  <span>Twitter</span>
                </button>
                <button className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </button>
                <button className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>مشاركة</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">مقالات ذات صلة</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all cursor-pointer">
              <h4 className="font-bold text-gray-900 mb-2">دليل React و TypeScript</h4>
              <p className="text-gray-600 text-sm">تطوير تطبيقات ويب حديثة</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all cursor-pointer">
              <h4 className="font-bold text-gray-900 mb-2">أمان تطبيقات الويب</h4>
              <p className="text-gray-600 text-sm">دليل عملي لحماية بيانات المستخدمين</p>
            </div>
          </div>
        </div>
      </article>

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
