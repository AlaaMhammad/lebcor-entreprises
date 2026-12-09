import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Twitter, Linkedin, Shield, Lock, AlertTriangle } from 'lucide-react';

interface Article3Props {
  onBack: () => void;
}

export function Article3({ onBack }: Article3Props) {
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
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=600&fit=crop"
              alt="أمان تطبيقات الويب"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>20 يناير 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>فريق Hoska Dev</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>18 دقيقة قراءة</span>
              </div>
              <span className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] text-white px-4 py-1 rounded-full text-sm font-semibold">
                الأمان
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              أمان تطبيقات الويب: دليل عملي لحماية بيانات المستخدمين
            </h1>

            {/* Author Box */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 mb-8 border-2 border-[#b7d19d]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#284b7d] to-[#b7d19d] rounded-full flex items-center justify-center text-2xl">
                  🔒
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">بقلم فريق Hoska Dev</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    خبراء في بناء حلول آمنة وموثوقة
                  </p>
                  <a
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#284b7d] hover:text-[#b7d19d] font-semibold text-sm flex items-center gap-1 transition-colors"
                  >
                    <span>تعرف على معايير الأمان لدينا</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">المقدمة</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                في عالمنا الرقمي اليوم، أصبح أمان تطبيقات الويب أولوية قصوى لا يمكن التهاون فيها. مع تزايد التهديدات السيبرانية وتطور أساليب الاختراق، يجب على المطورين والشركات أن يضعوا الأمان في صدارة أولوياتهم. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نبني تطبيقات آمنة ومحمية منذ اليوم الأول، لأننا نؤمن بأن حماية بيانات المستخدمين مسؤولية أخلاقية وقانونية.
              </p>

              <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 mb-6 border-2 border-red-200">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  <h3 className="font-bold text-gray-900">إحصائيات مقلقة:</h3>
                </div>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li>43% من الهجمات السيبرانية تستهدف الشركات الصغيرة والمتوسطة</li>
                  <li>متوسط تكلفة اختراق البيانات يتجاوز 4 ملايين دولار</li>
                  <li>60% من الشركات الصغيرة تغلق خلال 6 أشهر من الاختراق</li>
                  <li>95% من الاختراقات تحدث بسبب أخطاء بشرية</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">لماذا الأمان مهم؟</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نرى الأمان من ثلاث زوايا رئيسية:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. حماية المستخدمين</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                المستخدمون يثقون بنا ببياناتهم الشخصية والحساسة. خرق هذه الثقة يمكن أن يؤدي إلى عواقب وخيمة على المستخدمين من سرقة هوية وخسائر مالية. نحن في Hoska Dev نأخذ هذه المسؤولية بجدية تامة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. الامتثال القانوني</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                قوانين مثل GDPR و CCPA تفرض متطلبات صارمة على حماية البيانات. عدم الامتثال يمكن أن يؤدي إلى غرامات ضخمة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نضمن أن جميع تطبيقاتنا متوافقة مع المعايير الدولية.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. السمعة والثقة</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                اختراق واحد كافٍ لتدمير سمعة بنيتها لسنوات. الثقة صعبة البناء وسهلة الفقدان. نحن في Hoska Dev نساعد عملاءنا على بناء سمعة قوية من خلال الأمان الصلب.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">التهديدات الشائعة وكيفية التعامل معها</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. SQL Injection</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                واحد من أخطر أنواع الهجمات. يحدث عندما يدخل المهاجم كود SQL ضار في حقول الإدخال. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نحمي من هذا الهجوم باستخدام:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// ❌ طريقة خطرة - عرضة لـ SQL Injection
const query = \`SELECT * FROM users WHERE username = '\${username}'\`;

// ✅ طريقة آمنة - استخدام Parameterized Queries
const query = 'SELECT * FROM users WHERE username = ?';
db.execute(query, [username]);

// ✅ أفضل - استخدام ORM
const user = await User.findOne({ 
  where: { username: username } 
});`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. Cross-Site Scripting (XSS)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                يحدث عندما يتمكن المهاجم من حقن كود JavaScript ضار في صفحات الويب. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نستخدم عدة طبقات حماية:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// ❌ طريقة خطرة
element.innerHTML = userInput;

// ✅ طريقة آمنة - React تنظف تلقائياً
<div>{userInput}</div>

// ✅ تنظيف يدوي عند الحاجة
import DOMPurify from 'dompurify';
const clean = DOMPurify.sanitize(dirtyHTML);

// ✅ Content Security Policy Headers
Content-Security-Policy: default-src 'self'; 
  script-src 'self' 'nonce-random123';`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">3. Cross-Site Request Forgery (CSRF)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                هجوم يستغل ثقة المتصفح في الموقع المعتمد. نحمي منه في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> باستخدام:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>CSRF Tokens:</strong> رموز فريدة لكل جلسة</li>
                <li><strong>SameSite Cookies:</strong> تقييد إرسال الكوكيز</li>
                <li><strong>Double Submit Cookie:</strong> التحقق المزدوج</li>
                <li><strong>Custom Headers:</strong> رؤوس مخصصة للتحقق</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">4. Authentication و Authorization</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                المصادقة والتفويض هما خط الدفاع الأول. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نطبق أفضل الممارسات:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h4 className="font-bold text-gray-900 mb-3">استراتيجيات المصادقة الآمنة:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li><strong>تشفير كلمات المرور:</strong> استخدام bcrypt أو Argon2</li>
                  <li><strong>المصادقة الثنائية (2FA):</strong> طبقة أمان إضافية</li>
                  <li><strong>JWT Tokens:</strong> مع انتهاء صلاحية قصير</li>
                  <li><strong>Refresh Tokens:</strong> لتجديد الجلسات بأمان</li>
                  <li><strong>Rate Limiting:</strong> لمنع هجمات Brute Force</li>
                  <li><strong>Account Lockout:</strong> قفل الحساب بعد محاولات فاشلة</li>
                </ul>
              </div>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// تشفير كلمات المرور بـ bcrypt
import bcrypt from 'bcrypt';

const saltRounds = 12;
const hashedPassword = await bcrypt.hash(
  plainPassword, 
  saltRounds
);

// التحقق من كلمة المرور
const isValid = await bcrypt.compare(
  plainPassword, 
  hashedPassword
);

// إنشاء JWT Token آمن
import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);`}</pre>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">تأمين الاتصالات</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. HTTPS في كل مكان</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نصر على استخدام HTTPS لجميع الاتصالات. لا مجال للتهاون هنا:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>شهادات SSL/TLS:</strong> من Let's Encrypt أو موردين موثوقين</li>
                <li><strong>HTTP Strict Transport Security (HSTS):</strong> إجبار استخدام HTTPS</li>
                <li><strong>Certificate Pinning:</strong> للتطبيقات المحمولة</li>
                <li><strong>Perfect Forward Secrecy:</strong> لحماية الاتصالات السابقة</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. تأمين APIs</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                APIs هي نقاط الدخول الرئيسية للتطبيق. نحميها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> بشكل شامل:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// Rate Limiting Middleware
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'تجاوزت الحد المسموح من الطلبات'
});

app.use('/api/', limiter);

// Input Validation
import { body, validationResult } from 'express-validator';

app.post('/api/users', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  body('name').trim().escape()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});`}</pre>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">حماية البيانات الحساسة</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. التشفير في الراحة وأثناء النقل</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نشفر البيانات الحساسة في كل مرحلة:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>قاعدة البيانات:</strong> تشفير الحقول الحساسة</li>
                <li><strong>النسخ الاحتياطية:</strong> تشفير كامل</li>
                <li><strong>الأقراص:</strong> Full Disk Encryption</li>
                <li><strong>الذاكرة:</strong> تنظيف البيانات الحساسة</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. إدارة الأسرار (Secrets Management)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                المفاتيح وكلمات المرور لا يجب أن تكون في الكود أبداً. نستخدم في Hoska Dev:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// ❌ خطأ فادح - لا تفعل هذا أبداً!
const API_KEY = 'sk_live_abc123xyz789';

// ✅ استخدام متغيرات البيئة
require('dotenv').config();
const API_KEY = process.env.API_KEY;

// ✅ استخدام Vault للأسرار الحساسة
import vault from 'node-vault';

const vaultClient = vault({
  endpoint: process.env.VAULT_ADDR,
  token: process.env.VAULT_TOKEN
});

const secret = await vaultClient.read('secret/data/api-keys');
const API_KEY = secret.data.key;`}</pre>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الأمان على مستوى الكود</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. Dependency Security</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                المكتبات الخارجية يمكن أن تحتوي على ثغرات. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نراقب ونحدّث باستمرار:
              </p>

              <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm overflow-x-auto">
                <pre>{`// فحص الثغرات في المكتبات
npm audit

// إصلاح الثغرات تلقائياً
npm audit fix

// استخدام أدوات متقدمة
npm install -g snyk
snyk test
snyk monitor`}</pre>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. Code Reviews والاختبارات الأمنية</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، كل كود يمر بمراجعة أمنية:
              </p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
                <li><strong>Static Analysis:</strong> تحليل الكود للثغرات المحتملة</li>
                <li><strong>Penetration Testing:</strong> محاكاة هجمات حقيقية</li>
                <li><strong>Security Audits:</strong> مراجعات دورية شاملة</li>
                <li><strong>Automated Scanning:</strong> فحص تلقائي مستمر</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الأمان التشغيلي</h2>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">1. المراقبة والتسجيل</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نراقب كل شيء:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h4 className="font-bold text-gray-900 mb-3">ما نراقبه:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li>محاولات الدخول الفاشلة</li>
                  <li>الأنشطة المشبوهة والأنماط الغريبة</li>
                  <li>التغييرات في الصلاحيات</li>
                  <li>الوصول إلى البيانات ال��ساسة</li>
                  <li>الأخطاء والاستثناءات غير المتوقعة</li>
                  <li>استخدام الموارد غير الطبيعي</li>
                </ul>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">2. خطة الاستجابة للحوادث</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                في حالة حدوث اختراق، السرعة حاسمة. لدينا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> خطة واضحة:
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">نصائح عملية من Hoska Dev</h2>

              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6 border-2 border-[#b7d19d]">
                <h3 className="font-bold text-gray-900 mb-4">قائمة فحص الأمان:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                  <li>✅ استخدام HTTPS في جميع الصفحات</li>
                  <li>✅ تشفير كلمات المرور بـ bcrypt أو Argon2</li>
                  <li>✅ تفعيل المصادقة الثنائية (2FA)</li>
                  <li>✅ تنظيف جميع المدخلات من المستخدم</li>
                  <li>✅ استخدام Parameterized Queries لقاعدة البيانات</li>
                  <li>✅ تطبيق Content Security Policy</li>
                  <li>✅ تحديث المكتبات والتبعيات باستمرار</li>
                  <li>✅ تفعيل Rate Limiting على APIs</li>
                  <li>✅ إخفاء رسائل الأخطاء التفصيلية</li>
                  <li>✅ عمل نسخ احتياطية مشفرة منتظمة</li>
                  <li>✅ تطبيق مبدأ Least Privilege</li>
                  <li>✅ المراقبة والتسجيل المستمر</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">الخلاصة</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                الأمان ليس إضافة اختيارية، بل هو أساس بناء أي تطبيق ويب حديث. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a>، نتعامل مع الأمان كعملية مستمرة وليست حدثاً لمرة واحدة. نطبق نهج "الأمان بالتصميم" (Security by Design) في كل مشروع نع��ل عليه.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                سواء كنت تبني تطبيقاً جديداً أو تريد تأمين تطبيق موجود، <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#284b7d] hover:text-[#b7d19d] font-semibold">Hoska Dev</a> هنا لمساعدتك. فريقنا من خبراء الأمان السيبراني جاهز لتقديم استشارات شاملة وتطبيق أفضل الممارسات الأمنية في مشروعك.
              </p>

              <div className="bg-gradient-to-r from-[#284b7d] to-[#b7d19d] rounded-2xl p-8 text-white mt-8">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">احمِ تطبيقك اليوم!</h3>
                </div>
                <p className="mb-6 text-white/90 text-lg">
                  دع خبراء Hoska Dev يراجعون تطبيقك ويقدمون لك تقريراً شاملاً عن الثغرات الأمنية وخطة للتحسين
                </p>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#284b7d] px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all"
                >
                  <span>احصل على تدقيق أمني مجاني</span>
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
              <h4 className="font-bold text-gray-900 mb-2">تحسين أداء التطبيقات</h4>
              <p className="text-gray-600 text-sm">استراتيجيات متقدمة من Hoska Dev</p>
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
