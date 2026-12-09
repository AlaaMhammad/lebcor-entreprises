import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { Article1 } from './components/Article1';
import { Article2 } from './components/Article2';
import { Article3 } from './components/Article3';
import { Contact } from './components/Contact';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = '✏️ LEBCOR ENTREPRISES - خدمات إدارية';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>✏️</text></svg>";
  document.head.appendChild(link);
}

export type ServiceType = 'document-extraction' | 'error-correction' | 'file-review' | 'document-translation' | 'administrative-consulting';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'document-extraction',
    date: '2026-02-10',
    time: '10:00',
    address: 'حي النرجس، الرياض',
    status: 'pending',
    price: 250,
    details: 'استخراج رخصة تجارية جديدة',
    numberOfPeople: 1,
    tourDuration: '2 يوم',
    pickupLocation: 'حي النرجس',
    specialRequests: 'مطلوب سرعة في الإنجاز'
  },
  {
    id: '2',
    serviceType: 'error-correction',
    date: '2026-02-05',
    time: '14:00',
    address: 'حي الملقا، الرياض',
    status: 'completed',
    price: 180,
    details: 'تصحيح أخطاء في السجل التجاري',
    numberOfPeople: 1,
    tourDuration: '1 يوم',
    pickupLocation: 'حي الملقا'
  },
  {
    id: '3',
    serviceType: 'file-review',
    date: '2026-02-12',
    time: '11:00',
    address: 'حي العليا، الرياض',
    status: 'in-progress',
    price: 150,
    details: 'مراجعة ملفات الشركة الإدارية',
    numberOfPeople: 1,
    tourDuration: '3 أيام',
    pickupLocation: 'حي العليا',
    specialRequests: 'مراجعة شاملة لجميع الوثائق'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@lebcorentreprises.shop';

type ScreenType = 'landing' | 'blog' | 'article-1' | 'article-2' | 'article-3' | 'contact' | 'login' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [previousScreen, setPreviousScreen] = useState<ScreenType>('landing');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentScreen('home');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
    setCurrentScreen('home');
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('orders');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('landing');
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    setIsLoggedIn(false);
    setCurrentScreen('landing');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // Landing Page & Public Pages
  if (currentScreen === 'landing') {
    return (
      <LandingPage
        onLogin={() => setCurrentScreen('login')}
        onBlog={() => setCurrentScreen('blog')}
        onContact={() => setCurrentScreen('contact')}
      />
    );
  }

  if (currentScreen === 'blog') {
    return (
      <Blog
        onBack={() => setCurrentScreen('landing')}
        onArticle={(articleId) => {
          if (articleId === 1) setCurrentScreen('article-1');
          else if (articleId === 2) setCurrentScreen('article-2');
          else if (articleId === 3) setCurrentScreen('article-3');
        }}
      />
    );
  }

  if (currentScreen === 'article-1') {
    return <Article1 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'article-2') {
    return <Article2 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'article-3') {
    return <Article3 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'contact') {
    return <Contact onBack={() => setCurrentScreen('landing')} />;
  }

  // Auth Pages
  if (!isLoggedIn) {
    if (currentScreen === 'login') {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onBack={() => setCurrentScreen('landing')}
          onPrivacy={() => {
            setPreviousScreen('login');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('login');
            setCurrentScreen('terms');
          }}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen)} />;
    }

    return (
      <LandingPage
        onLogin={() => setCurrentScreen('login')}
        onBlog={() => setCurrentScreen('blog')}
        onContact={() => setCurrentScreen('contact')}
      />
    );
  }

  // App Pages (Logged in)
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-[#284b7d] font-medium"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-[#b7d19d]/30 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-[#284b7d] to-[#b7d19d] shadow-lg scale-110'
                  : 'bg-blue-100 group-hover:bg-blue-200'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-[#284b7d]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-[#284b7d] font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-[#284b7d] to-[#b7d19d] shadow-lg scale-110'
                  : 'bg-blue-100 group-hover:bg-blue-200'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-[#284b7d]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-[#284b7d] font-medium'
                  : 'text-gray-600'
              }`}>
                حجز خدمة
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-[#284b7d] to-[#b7d19d] shadow-lg scale-110'
                  : 'bg-blue-100 group-hover:bg-blue-200'
              }`}>
                <Calendar className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-[#284b7d]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-[#284b7d] font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              ['profile', 'account-info', 'help', 'privacy', 'terms'].includes(currentScreen)
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                ['profile', 'account-info', 'help', 'privacy', 'terms'].includes(currentScreen)
                  ? 'bg-gradient-to-br from-[#284b7d] to-[#b7d19d] shadow-lg scale-110'
                  : 'bg-blue-100 group-hover:bg-blue-200'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  ['profile', 'account-info', 'help', 'privacy', 'terms'].includes(currentScreen) ? 'text-white' : 'text-[#284b7d]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                ['profile', 'account-info', 'help', 'privacy', 'terms'].includes(currentScreen)
                  ? 'text-[#284b7d] font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
