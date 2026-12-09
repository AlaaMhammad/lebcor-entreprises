import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Twitter, Linkedin } from 'lucide-react';

interface Article1Props {
  onBack: () => void;
}

export function Article1({ onBack }: Article1Props) {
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
              src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop"
              alt="React و TypeScript"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>1 فبراير 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>فريق Hoska Dev</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>15 دقيقة قراءة</span>
              </div>
              <span className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-4 py-1 rounded-full text-sm font-semibold">
                تطوير الويب
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              دليلك الشامل لتطوير تطبيقات الويب الحديثة باستخدام React و TypeScript
            </h1>

            {/* Author Box */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 mb-8 border-2 border-[#b7d19d]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center text-2xl">
                  👨‍💻
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">بقلم فريق Hoska Dev</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    خبراء في تطوير الحلول التقنية المتقدمة
                  </p>
                  <a
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold text-sm flex items-center gap-1 transition-colors"
                  >
                    <span>زيارة موقعنا</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">المقدمة</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                في عالم تطوير الويب الحديث، أصبحت React و TypeScript من أقوى الأدوات التي يعتمد عليها المطورون حول العالم. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم هذه التقنيات لبناء تطبيقات ويب قوية وقابلة للتطوير لعملائنا. في هذا المقال، سنشاركك دليلاً شاملاً يغطي كل ما تحتاج معرفته لبدء رحلتك في تطوير تطبيقات الويب باستخدام React و TypeScript.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">لماذا React و TypeScript؟</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                React هي مكتبة JavaScript تم تطويرها بواسطة فيسبوك لبناء واجهات المستخدم التفاعلية. تتميز React بنهج Component-Based الذي يجعل الكود أكثر تنظيماً وقابلية لإعادة الاستخدام. من جهة أخرى، TypeScript هي لغة برمجة مبنية على JavaScript تضيف نظام الأنواع الثابتة (Static Typing)، مما يقلل من الأخطاء البرمجية ويحسن من جودة الكود.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نجد أن الجمع بين React و TypeScript يوفر بيئة تطوير مثالية تجمع بين المرونة والأمان. هذا المزيج يساعدنا على:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li>اكتشاف الأخطاء في مرحلة التطوير بدلاً من وقت التشغيل</li>
                <li>تحسين تجربة المطور مع IntelliSense و Auto-completion</li>
                <li>كتابة كود أكثر وضوحاً وسهولة في الصيانة</li>
                <li>تسهيل العمل الجماعي في المشاريع الكبيرة</li>
                <li>بناء تطبيقات أكثر استقراراً وأماناً</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">إعداد بيئة التطوير</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                قبل البدء في تطوير تطبيق React مع TypeScript، تحتاج إلى إعداد بيئة التطوير الخاصة بك. نوصي في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> باستخدام الأدوات التالية:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h3 className="font-bold text-gray-900 mb-3">الأدوات الأساسية:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li><strong>Node.js:</strong> بيئة تشغيل JavaScript</li>
                  <li><strong>npm أو yarn:</strong> مدير الحزم</li>
                  <li><strong>Visual Studio Code:</strong> محرر الكود المفضل</li>
                  <li><strong>Git:</strong> نظام التحكم في الإصدارات</li>
                  <li><strong>Vite أو Create React App:</strong> أدوات بناء المشروع</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">إنشاء مشروع React مع TypeScript</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                لإنشاء مشروع جديد، يمكنك استخدام Vite الذي نفضله في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> نظراً لسرعته الفائقة:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <code>npm create vite@latest my-app -- --template react-ts</code>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                أو باستخدام Create React App:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <code>npx create-react-app my-app --template typescript</code>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">المفاهيم الأساسية في React</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. المكونات (Components)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                المكونات هي اللبنات الأساسية لأي تطبيق React. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم Functional Components مع TypeScript بشكل أساسي. هذا مثال على مكون بسيط:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'primary' 
}) => {
  return (
    <button 
      onClick={onClick}
      className={\`btn btn-\${variant}\`}
    >
      {label}
    </button>
  );
};`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. الحالة (State) و الخصائص (Props)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في React، State يمثل البيانات المتغيرة داخل المكون، بينما Props هي البيانات التي يتم تمريرها من المكون الأب إلى المكون الابن. TypeScript يساعدنا على تعريف أنواع هذه البيانات بدقة، مما يقلل من الأخطاء.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. الـ Hooks</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Hooks هي وظائف خاصة في React تسمح لك باستخدام State والميزات الأخرى في Functional Components. أهم الـ Hooks التي نستخدمها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>useState:</strong> لإدارة الحالة المحلية للمكون</li>
                <li><strong>useEffect:</strong> لتنفيذ التأثيرات الجانبية</li>
                <li><strong>useContext:</strong> للوصول إلى البيانات المشتركة</li>
                <li><strong>useRef:</strong> للوصول المباشر إلى عناصر DOM</li>
                <li><strong>useMemo و useCallback:</strong> لتحسين الأداء</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">أفضل الممارسات من Hoska Dev</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. تنظيم المشروع</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نتبع بنية مشروع واضحة ومنظمة:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`src/
  ├── components/      # المكونات القابلة لإعادة الاستخدام
  ├── pages/          # صفحات التطبيق
  ├── hooks/          # Custom Hooks
  ├── utils/          # وظائف مساعدة
  ├── types/          # تعريفات TypeScript
  ├── services/       # خدمات API
  └── App.tsx         # المكون الرئيسي`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. استخدام TypeScript بفعالية</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                نوصي بتعريف الأنواع (Types) و الواجهات (Interfaces) في ملفات منفصلة:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// types/user.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export type UserStatus = 'active' | 'inactive' | 'pending';`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. إدارة الحالة</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                للمشاريع الصغيرة والمتوسطة، نستخدم Context API مع useReducer. للمشاريع الكبيرة، نفضل Redux Toolkit أو Zustand في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">4. التعامل مع API</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                نوصي باستخدام مكتبات مثل Axios أو React Query لإدارة استدعاءات API بكفاءة:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// services/api.ts
import axios from 'axios';
import { User } from '../types/user';

export const api = axios.create({
  baseURL: 'https://api.example.com',
});

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>('/users');
  return response.data;
};`}</pre>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">تحسين الأداء</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نهتم بشدة بأداء التطبيقات. إليك بعض التقنيات التي نستخدمها:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Code Splitting:</strong> تقسيم الكود إلى أجزاء أصغر باستخدام React.lazy</li>
                <li><strong>Memoization:</strong> استخدام React.memo و useMemo لتجنب إعادة التصيير غير الضرورية</li>
                <li><strong>Virtualization:</strong> استخدام مكتبات مثل react-window للقوائم الطويلة</li>
                <li><strong>Image Optimization:</strong> تحسين الصور وتحميلها بشكل lazy</li>
                <li><strong>Bundle Size Optimization:</strong> تقليل حجم الحزمة النهائية</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الاختبار والجودة</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                الاختبار جزء أساسي من عملية التطوير في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>. نستخدم:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Jest:</strong> لاختبار الوحدات (Unit Testing)</li>
                <li><strong>React Testing Library:</strong> لاختبار المكونات</li>
                <li><strong>Cypress:</strong> للاختبارات الشاملة (E2E Testing)</li>
                <li><strong>ESLint و Prettier:</strong> لضمان جودة الكود</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الخلاصة</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                تطوير تطبيقات الويب باستخدام React و TypeScript أصبح المعيار الذهبي في الصناعة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم هذه التقنيات يومياً لبناء حلول قوية وقابلة للتطوير لعملائنا حول العالم.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                إذا كنت تبحث عن شريك تقني موثوق لتطوير تطبيقك القادم، <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> هنا لمساعدتك. نحن نجمع بين الخبرة التقنية العميقة والفهم العميق لاحتياجات العمل لنقدم لك حلولاً تتجاوز توقعاتك.
              </p>

              <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-2xl p-8 text-white mt-8">
                <h3 className="text-2xl font-bold mb-4">هل تحتاج مساعدة في مشروعك؟</h3>
                <p className="mb-6 text-white/90">
                  فريق Hoska Dev مستعد لمساعدتك في تحويل فكرتك إلى واقع. تواصل معنا اليوم!
                </p>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#284b7d] px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all"
                >
                  <span>زيارة Hoska Dev</span>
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
              <h4 className="font-bold text-gray-900 mb-2">كيف تحسّن أداء تطبيقات الويب</h4>
              <p className="text-gray-600 text-sm">استراتيجيات متقدمة من Hoska Dev</p>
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
