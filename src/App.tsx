import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Search, 
  BookOpen, 
  Newspaper, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  History,
  Clock,
  Trash2,
  Star,
  Quote,
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  RefreshCw,
  Menu,
  X,
  ExternalLink,
  Sun,
  Moon,
  Sparkles,
  ArrowLeft,
  Copy,
  Check,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Key,
  ClipboardCheck
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Markdown from 'react-markdown';
import { ExamInfo, ExamType, ResultCheckParams, ResultResponse } from './types';
import { getStudyAdvice } from './services/geminiService';
import studentHeroImg1 from './assets/images/nigerian_student_success_1780054694775.png';
import studentHeroImg2 from './assets/images/student_study_1780054913402.png';
import studentHeroImg3 from './assets/images/students_collaboration_1780054932075.png';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DEFAULT_EXAMS: ExamInfo[] = [
  {
    id: "waec",
    name: "WAEC",
    fullName: "West African Examinations Council",
    description: "The premier examination body in West Africa, providing quality and reliable educational assessment.",
    color: "blue",
    officialUrl: "https://www.waecdirect.org",
    pinPrice: 5400,
    costPrice: 5140
  },
  {
    id: "neco",
    name: "NECO",
    fullName: "National Examinations Council",
    description: "Nigeria's national examination body for secondary school students.",
    color: "green",
    officialUrl: "https://result.neco.gov.ng",
    pinPrice: 2300,
    costPrice: 2000
  },
  {
    id: "nabteb",
    name: "NABTEB",
    fullName: "National Business and Technical Examinations Board",
    description: "Focused on craft and technical level examinations in Nigeria.",
    color: "orange",
    officialUrl: "https://eworld.nabteb.gov.ng",
    pinPrice: 1000,
    costPrice: 820
  },
  {
    id: "waec-verification",
    name: "WAEC Verification",
    fullName: "WAEC Result Verification PIN",
    description: "Used for verifying WAEC results for institutions and organizations.",
    color: "purple",
    officialUrl: "https://www.waecdirect.org",
    pinPrice: 3650,
    costPrice: 3500
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'checker' | 'buy' | 'prep' | 'docs' | 'privacy' | 'terms' | 'admin'>('home');
  const [exams, setExams] = useState<ExamInfo[]>(DEFAULT_EXAMS);
  const [examsLoading, setExamsLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState<ExamType | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [paystackKey, setPaystackKey] = useState<string>("");
  const [customPaystackKey, setCustomPaystackKey] = useState<string>(() => localStorage.getItem("customPaystackKey") || "");
  const [naijaApiKey, setNaijaApiKey] = useState<string>(() => localStorage.getItem("naijaApiKey") || "_lWUc2TxNWFwAT2e5cNZafb_CiGxcMEM0N2D-ToksoihXftgF_ey6Kvb2wmxXqGrWyaJyIPTN-29knjtdTOUmHtHGqTiCG3AsV2P_1771713315");
  const [naijaBaseUrl, setNaijaBaseUrl] = useState<string>(() => localStorage.getItem("naijaBaseUrl") || "https://www.naijaresultpins.com/api/v1/exam-card/buy");
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        return savedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (customPaystackKey) {
      localStorage.setItem("customPaystackKey", customPaystackKey);
    }
  }, [customPaystackKey]);

  useEffect(() => {
    if (naijaApiKey) {
      localStorage.setItem("naijaApiKey", naijaApiKey);
    }
  }, [naijaApiKey]);

  useEffect(() => {
    if (naijaBaseUrl) {
      localStorage.setItem("naijaBaseUrl", naijaBaseUrl);
    }
  }, [naijaBaseUrl]);

  useEffect(() => {
    const saved = localStorage.getItem("customPaystackKey");
    if (paystackKey && !saved) {
      setCustomPaystackKey(paystackKey);
    }
  }, [paystackKey]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleDarkMode = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    setExamsLoading(true);
    
    // Fetch config
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.paystackPublicKey) {
          setPaystackKey(data.paystackPublicKey);
        }
      })
      .catch(err => console.error("Failed to fetch config:", err));

    fetch('/api/exams/info')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setExams(data);
        }
        setExamsLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch exams:", err);
        setExamsLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => { setActiveTab('home'); setSelectedExam(null); }}
            >
              <div className="bg-emerald-600 p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-emerald-900">zayyatpins.com</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')}>Home</NavButton>
              <NavButton active={activeTab === 'checker'} onClick={() => setActiveTab('checker')}>Checker</NavButton>
              <NavButton active={activeTab === 'buy'} onClick={() => setActiveTab('buy')}>Buy Pins</NavButton>
              <NavButton active={activeTab === 'prep'} onClick={() => setActiveTab('prep')}>AI Prep</NavButton>
              <NavButton active={activeTab === 'docs'} onClick={() => setActiveTab('docs')}>API Docs</NavButton>
              <NavButton active={activeTab === 'admin'} onClick={() => setActiveTab('admin')}>Admin</NavButton>
              
              <div className="h-4 w-[1px] bg-neutral-200 dark:bg-neutral-800" />
              
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none flex items-center justify-center hover:cursor-pointer"
                title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-amber-500 hover:scale-110 transition-transform duration-200" />
                ) : (
                  <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-300 hover:scale-110 transition-transform duration-200" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none flex items-center justify-center hover:cursor-pointer mr-1"
                title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-amber-500" />
                ) : (
                  <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                )}
              </button>
              <button className="p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-neutral-200 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                <MobileNavButton active={activeTab === 'home'} onClick={() => { setActiveTab('home'); setIsMenuOpen(false); }}>Home</MobileNavButton>
                <MobileNavButton active={activeTab === 'checker'} onClick={() => { setActiveTab('checker'); setIsMenuOpen(false); }}>Result Checker</MobileNavButton>
                <MobileNavButton active={activeTab === 'buy'} onClick={() => { setActiveTab('buy'); setIsMenuOpen(false); }}>Buy Pins</MobileNavButton>
                <MobileNavButton active={activeTab === 'prep'} onClick={() => { setActiveTab('prep'); setIsMenuOpen(false); }}>AI Study Prep</MobileNavButton>
                <MobileNavButton active={activeTab === 'docs'} onClick={() => { setActiveTab('docs'); setIsMenuOpen(false); }}>API Docs</MobileNavButton>
                <MobileNavButton active={activeTab === 'admin'} onClick={() => { setActiveTab('admin'); setIsMenuOpen(false); }}>Admin</MobileNavButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && <HomeSection key="home" exams={exams} onSelectExam={(id) => { setSelectedExam(id); setActiveTab('checker'); }} onBuyPin={(id) => { setSelectedExam(id); setActiveTab('buy'); }} loading={examsLoading} />}
          {activeTab === 'checker' && <CheckerSection key="checker" initialExam={selectedExam} exams={exams} />}
          {activeTab === 'buy' && (
            <BuySection 
              key="buy" 
              initialExam={selectedExam} 
              exams={exams} 
              loading={examsLoading} 
              paystackKey={paystackKey} 
              customPaystackKey={customPaystackKey}
              naijaApiKey={naijaApiKey}
              naijaBaseUrl={naijaBaseUrl}
              onExamsUpdated={setExams} 
            />
          )}
          {activeTab === 'prep' && <PrepSection key="prep" />}
          {activeTab === 'docs' && <DocsSection key="docs" />}
          {activeTab === 'privacy' && <PrivacySection key="privacy" />}
          {activeTab === 'terms' && <TermsSection key="terms" />}
          {activeTab === 'admin' && (
            <AdminSection 
              key="admin" 
              exams={exams} 
              customPaystackKey={customPaystackKey}
              setCustomPaystackKey={setCustomPaystackKey}
              naijaApiKey={naijaApiKey}
              setNaijaApiKey={setNaijaApiKey}
              naijaBaseUrl={naijaBaseUrl}
              setNaijaBaseUrl={setNaijaBaseUrl}
              onExamsUpdated={setExams} 
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-neutral-900 text-neutral-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-emerald-500 w-6 h-6" />
                <span className="font-serif text-xl font-bold text-white">zayyatpins.com</span>
              </div>
              <p className="text-sm">Empowering Nigerian students with easy access to examination resources and AI-driven learning tools.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">WAEC Official Portal</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">NECO Official Portal</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">NABTEB Official Portal</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setActiveTab('privacy')} className="hover:text-emerald-400 transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => setActiveTab('terms')} className="hover:text-emerald-400 transition-colors">Terms of Service</button></li>
                <li className="text-neutral-500 italic mt-4">Support: zayyanuyunusa227@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-xs space-y-2">
            <p>© {new Date().getFullYear()} zayyatpins.com. Not affiliated with WAEC, NECO, or NABTEB.</p>
            <p className="text-neutral-500">Developed by Zayyat Ibrahim (+2347033807736)</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Support Button */}
      <motion.a
        href="https://wa.me/2347033807736?text=Hello%20ZayyatPins%2C%20I%20need%20support%20with%20my%20exam%20pin."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.3)] hover:bg-[#20ba59] transition-all duration-300 font-medium border border-emerald-400/30 group hover:scale-[1.05] hover:cursor-pointer"
        id="whatsapp-floating-button"
      >
        <div className="relative flex items-center justify-center">
          {/* Pulsing notification indicator */}
          <span className="absolute -top-1.5 -right-1.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
          {/* WhatsApp SVG Icon */}
          <svg
            className="w-4 h-4 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.705 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.815 0 00-3.48-8.413z" />
          </svg>
        </div>
        <span className="text-xs font-bold font-sans tracking-wide">
          Chat with Admin
        </span>
      </motion.a>
    </div>
  );
}

function NavButton({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "text-sm font-medium transition-colors relative py-2",
        active ? "text-emerald-600" : "text-neutral-600 hover:text-emerald-500"
      )}
    >
      {children}
      {active && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"
        />
      )}
    </button>
  );
}

function MobileNavButton({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "block w-full text-left px-3 py-2 rounded-md text-base font-medium",
        active ? "bg-emerald-50 text-emerald-700" : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
      )}
    >
      {children}
    </button>
  );
}

function HomeSection({ exams, onSelectExam, onBuyPin, loading }: { exams: ExamInfo[], onSelectExam: (id: ExamType) => void, onBuyPin: (id: ExamType) => void, loading: boolean }) {
  const slides = [
    {
      img: studentHeroImg1,
      title: "Fast, Trustworthy & Reliable",
      subtitle: "Pins activate instantly on official site",
      badge: "⭐ Premium Vendor"
    },
    {
      img: studentHeroImg2,
      title: "Excellent Academic Journey",
      subtitle: "Buy WAEC, NECO & NABTEB 24/7",
      badge: "⚡ Instant Delivery"
    },
    {
      img: studentHeroImg3,
      title: "Achieve Great Results",
      subtitle: "Over 10,000+ students served across Nigeria",
      badge: "🎓 High Success"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const testimonials = [
    {
      name: "Salim M kabir",
      role: "WAEC Candidate",
      text: "I got my WAEC result token within seconds of making payment. Incredible speed, completely secure, and very easy to check directly on the portal!",
      rating: 5,
      location: "Kano State",
      initials: "SK"
    },
    {
      name: "Adamu A Adamu",
      role: "NECO Candidate",
      text: "Best platform to buy result checkers in Nigeria. The price for NECO token is the cheapest online, and the instant email delivery was fantastic.",
      rating: 5,
      location: "Kaduna State",
      initials: "AA"
    },
    {
      name: "Hayatu Garba",
      role: "NABTEB Candidate",
      text: "I was skeptical at first, but my NABTEB pin was delivered to my phone instantly. I checked my result immediately with no stress at all. 100% recommended!",
      rating: 5,
      location: "Abuja, FCT",
      initials: "HG"
    },
    {
      name: "Chinedu Okechukwu",
      role: "WAEC & NECO Student",
      text: "Outstanding service. The customer care is highly responsive and verified the pin with me on WhatsApp. A solid 10/10 for reliability.",
      rating: 5,
      location: "Enugu State",
      initials: "CO"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 md:py-12 bg-radial from-emerald-50/20 to-transparent rounded-3xl">
        {/* Left column: Text & CTA */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            2026 ACTIVE PORTAL - INSTANT VENDING
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neutral-900 leading-tight">
            Your Gateway to <span className="text-emerald-600 relative inline-block">Academic Success</span>
          </h1>
          <p className="text-base md:text-lg text-neutral-600 max-w-xl leading-relaxed">
            Buy WAEC, NECO, and NABTEB result checker pins instantly via card or bank transfer. Print or access your result tokens immediately with 100% direct portal delivery.
          </p>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-4 py-2 border-y border-neutral-100 max-w-lg">
            <div>
              <p className="text-xl font-bold text-emerald-600 font-mono">100%</p>
              <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Instant SMS/E-Delivery</p>
            </div>
            <div>
              <p className="text-xl font-bold text-neutral-800 font-mono">₦2,300</p>
              <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Lowest NECO Price</p>
            </div>
            <div>
              <p className="text-xl font-bold text-neutral-800 font-mono">10K+</p>
              <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Happy Students</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => onSelectExam('waec')}
              className="bg-emerald-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 hover:cursor-pointer flex items-center gap-2"
            >
              Check My Result <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onBuyPin('waec')}
              className="bg-neutral-900 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-neutral-800 transition-all shadow-lg hover:cursor-pointer"
            >
              Buy Checker Pins
            </button>
          </div>
        </div>

        {/* Right column: Image Frame */}
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-100 to-teal-50 rounded-2xl blur-2xl opacity-60 -z-10 transform rotate-3 scale-95" />
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative bg-white p-3 rounded-2xl border border-neutral-200/80 shadow-xl overflow-hidden group"
          >
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-100 w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full relative"
                >
                  <img 
                    src={slides[currentSlide].img}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-90" />
                  
                  <div className="absolute bottom-6 left-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-white/50 shadow-lg">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs flex-shrink-0">
                        ★
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-neutral-800 leading-tight">{slides[currentSlide].title}</h4>
                        <p className="text-[10px] text-emerald-700 font-semibold leading-none mt-1">{slides[currentSlide].subtitle}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Soft decorative badge */}
            <AnimatePresence mode="wait">
              <motion.span 
                key={currentSlide}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute -top-3 -right-3 bg-neutral-900 text-amber-400 font-sans font-bold text-[10px] uppercase px-3 py-1 rounded-full shadow-lg border border-neutral-800 tracking-wider z-10"
              >
                {slides[currentSlide].badge}
              </motion.span>
            </AnimatePresence>

            {/* Slider Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-300 hover:scale-125 hover:cursor-pointer",
                    currentSlide === idx ? "bg-white w-3" : "bg-white/40"
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {exams.map((exam) => (
          <motion.div 
            key={exam.id}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm flex flex-col h-full"
          >
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
              exam.id === 'waec' ? "bg-blue-100 text-blue-600" : 
              exam.id === 'neco' ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
            )}>
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">{exam.name}</h3>
            <p className="text-neutral-500 text-sm mb-6 flex-grow">{exam.description}</p>
            <div className="space-y-3">
              <button 
                onClick={() => onSelectExam(exam.id)}
                className="w-full py-2 rounded-lg bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                Check Result <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => onBuyPin(exam.id)}
                className="w-full py-2 rounded-lg border border-emerald-600 text-emerald-600 text-sm font-semibold hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
              >
                Buy {exam.name} Pin (₦{exam.pinPrice})
              </button>
            </div>
          </motion.div>
        ))}
      </section>
    )}

      {/* How It Works Section */}
      <section className="py-8 md:py-12 border-t border-neutral-100 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
            ⚙️ Simple Process
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900 tracking-tight">
            How the Application Works
          </h2>
          <p className="text-sm text-neutral-500 leading-normal max-w-lg mx-auto">
            Follow these four simple steps to instantly purchase, retrieve, and use your exam verification tokens.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-sm relative space-y-4 hover:border-emerald-200 hover:shadow-md transition-all group">
            <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-neutral-300 group-hover:text-emerald-400 transition-colors">
              STEP 01
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-tight">Select Exam Pin</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Choose your preferred exam checker from WAEC, NECO, or NABTEB with real-time updated vending portal prices.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-sm relative space-y-4 hover:border-emerald-200 hover:shadow-md transition-all group">
            <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-neutral-300 group-hover:text-emerald-400 transition-colors">
              STEP 02
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-tight">Secure Payment</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Complete your payment securely via Paystack using card, bank transfer, or USSD checkout options.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-sm relative space-y-4 hover:border-emerald-200 hover:shadow-md transition-all group">
            <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-neutral-300 group-hover:text-emerald-400 transition-colors">
              STEP 03
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Key className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-tight">Instant Delivery</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Your purchased Serial Number & PIN are delivered instantly on-screen and also sent directly to your email address.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-sm relative space-y-4 hover:border-emerald-200 hover:shadow-md transition-all group font-sans">
            <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-neutral-300 group-hover:text-emerald-400 transition-colors">
              STEP 04
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-tight">Check Result</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Check results instantly on our integrated Portal or seamlessly proceed directly to the official exam checker website.
            </p>
          </div>
        </div>
      </section>

      {/* Student Testimonials Carousel Section */}
      <section className="py-8 md:py-12 border-t border-neutral-100 dark:border-neutral-800 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider dark:bg-emerald-950/40 dark:text-emerald-300">
            💬 SUCCESS STORIES
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900 dark:text-white tracking-tight">
            Loved by Nigerian Students
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-normal max-w-lg mx-auto">
            See how candidates across the country use our platform to fast-track their result checking.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative px-4">
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 p-8 rounded-3xl shadow-lg md:p-10 overflow-hidden min-h-[280px] md:min-h-[220px] flex items-center justify-center">
            {/* Absolute decorative quotation mark */}
            <Quote className="absolute -top-4 -left-2 w-24 h-24 text-neutral-100/60 dark:text-neutral-800/20 transform -rotate-12 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.3 }}
                className="relative space-y-5 flex flex-col items-center text-center w-full z-10"
              >
                {/* Star Rating */}
                <div className="flex items-center justify-center gap-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-250 font-medium italic leading-relaxed max-w-2xl px-6">
                  "{testimonials[currentTestimonial].text}"
                </p>

                {/* Profile Section */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-extrabold text-sm flex items-center justify-center shadow-inner border border-emerald-200/30">
                    {testimonials[currentTestimonial].initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-neutral-900 dark:text-white uppercase tracking-wider">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-semibold leading-none mt-1">
                      {testimonials[currentTestimonial].role} • {testimonials[currentTestimonial].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Manual Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-20">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="p-1.5 rounded-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 transition-all hover:cursor-pointer hover:scale-110 active:scale-95"
                type="button"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            
            <div className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-20">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="p-1.5 rounded-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 transition-all hover:cursor-pointer hover:scale-110 active:scale-95"
                type="button"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Dots Indicators */}
          <div className="flex justify-center items-center gap-1.5 mt-4">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentTestimonial(idx)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all duration-300 hover:scale-125 hover:cursor-pointer",
                  currentTestimonial === idx ? "bg-emerald-600 dark:bg-emerald-400 w-3" : "bg-neutral-300 dark:bg-neutral-700"
                )}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Admin Section */}
      <section className="bg-neutral-50 rounded-2xl p-6 md:p-8 border border-neutral-200/80 max-w-4xl mx-auto shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-lg">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse animate-duration-1000"></span>
              If you need help
            </span>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-neutral-900 tracking-tight">
              CONTACT ADMIN
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              If you encounter any issues during verification, card vending transactions, or result checking, please reach out directly for instant support.
            </p>
          </div>
          <div className="w-full md:w-auto flex-shrink-0 bg-white p-5 rounded-xl border border-neutral-150 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Phone / WhatsApp</p>
                <a href="tel:+2347033807736" className="text-xs font-bold text-neutral-800 hover:text-emerald-600 transition-colors font-mono">
                  +234 7033807736
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Email Address</p>
                <a href="mailto:zayyatpins@gmail.com" className="text-xs font-bold text-neutral-800 hover:text-emerald-600 transition-colors font-mono font-medium">
                  zayyatpins@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 max-w-xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 mt-0.5 flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Contact Office</p>
                <p className="text-xs text-neutral-600 leading-normal font-medium">
                  Police Barrack, Yelwa Police Training School Bauchi, Bauchi State
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

declare global {
  interface Window {
    PaystackPop: any;
  }
}

function BuySection({ 
  initialExam, 
  exams, 
  loading: examsLoading, 
  paystackKey,
  customPaystackKey,
  naijaApiKey,
  naijaBaseUrl,
  onExamsUpdated
}: { 
  initialExam: ExamType | null, 
  exams: ExamInfo[], 
  loading: boolean, 
  paystackKey: string,
  customPaystackKey: string,
  naijaApiKey: string,
  naijaBaseUrl: string,
  onExamsUpdated?: (exams: ExamInfo[]) => void
}) {
  const [examType, setExamType] = useState<ExamType>(initialExam || (exams.length > 0 ? exams[0].id : 'waec'));
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [purchaseResult, setPurchaseResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Historical transactions state (stored locally)
  const [savedTransactions, setSavedTransactions] = useState<any[]>([]);
  const [expandedTx, setExpandedTx] = useState<number | null>(null);
  const [copiedPin, setCopiedPin] = useState<string | null>(null);
  const [copiedSerial, setCopiedSerial] = useState<string | null>(null);

  const loadTransactions = () => {
    try {
      const stored = localStorage.getItem('purchase_transactions');
      if (stored) {
        setSavedTransactions(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load saved transactions:", e);
    }
  };

  useEffect(() => {
    loadTransactions();
    const handlePurchaseAdded = () => {
      loadTransactions();
    };
    window.addEventListener('purchase_added', handlePurchaseAdded);
    return () => {
      window.removeEventListener('purchase_added', handlePurchaseAdded);
    };
  }, []);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear your local purchase history? This action is irreversible.")) {
      localStorage.removeItem('purchase_transactions');
      setSavedTransactions([]);
      setExpandedTx(null);
    }
  };

  const deleteTransaction = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Delete this purchase from history?")) {
      const updated = savedTransactions.filter(tx => tx.transactionId !== id);
      localStorage.setItem('purchase_transactions', JSON.stringify(updated));
      setSavedTransactions(updated);
      setExpandedTx(null);
    }
  };

  // Update examType if initialExam changes or exams load
  useEffect(() => {
    if (initialExam) {
      setExamType(initialExam);
    } else if (exams.length > 0 && !examType) {
      setExamType(exams[0].id);
    }
  }, [initialExam, exams]);

  const selectedExamInfo = exams.find(e => e.id === examType);
  const totalAmount = (selectedExamInfo?.pinPrice || 0) * quantity;

  const handleVerify = async (reference: string) => {
    try {
      const verifyRes = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference,
          examType,
          quantity,
          email,
          naijaApiKey,
          naijaBaseUrl
        })
      });
      const data = await verifyRes.json();
      if (verifyRes.ok) {
        setPurchaseResult(data);
        
        // Save successfully purchased PIN details into local storage transaction history
        try {
          const stored = localStorage.getItem('purchase_transactions');
          const txs = stored ? JSON.parse(stored) : [];
          const newTx = {
            transactionId: data.transactionId || reference,
            examType,
            quantity,
            email,
            totalAmount: data.totalAmount || totalAmount,
            timestamp: new Date().toISOString(),
            pins: data.pins || []
          };
          const updatedTxs = [newTx, ...txs].slice(0, 5);
          localStorage.setItem('purchase_transactions', JSON.stringify(updatedTxs));
          window.dispatchEvent(new Event('purchase_added'));
        } catch (e) {
          console.error("Local transactions log error:", e);
        }
      } else {
        setError(data.error || "Verification failed. Please contact support with reference: " + reference);
      }
    } catch (err) {
      setError("Connection error during verification. Reference: " + reference);
    } finally {
      setLoading(false);
    }
  };

  const handlePaystackPayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (examsLoading) {
      setError("Please wait while exam data is loading...");
      return;
    }

    if (!selectedExamInfo) {
      setError("Please select a valid exam body");
      return;
    }

    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!window.PaystackPop) {
      setError("Payment system is still loading. Please refresh the page.");
      return;
    }

    setLoading(true);
    setError(null);

    if (totalAmount <= 0) {
      setError("Invalid amount. Please select an exam and quantity.");
      setLoading(false);
      return;
    }

    const publicKey = customPaystackKey || paystackKey || import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;
    
    if (!publicKey || publicKey.includes("placeholder")) {
      setError("Paystack Public Key is missing or invalid. Please configure PAYSTACK_PUBLIC_KEY in your settings.");
      setLoading(false);
      return;
    }

    console.log("Initializing Paystack with key:", publicKey ? "User Key" : "Placeholder");
    console.log("Amount (kobo):", Math.round(totalAmount * 100));

    try {
      const handler = window.PaystackPop.setup({
        key: publicKey || "pk_test_placeholder",
        email: email,
        amount: Math.round(totalAmount * 100),
        currency: "NGN",
        ref: 'NRE_' + Math.floor((Math.random() * 1000000000) + 1),
        callback: function(response: any) {
          console.log("Payment successful, reference:", response.reference);
          handleVerify(response.reference);
        },
        onClose: function() {
          setLoading(false);
          setError("Payment window closed");
        }
      });

      handler.openIframe();
    } catch (err: any) {
      setLoading(false);
      setError("Could not initialize payment: " + err.message);
    }
  };

  if (examsLoading && exams.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-neutral-500 font-medium">Loading exam data...</p>
      </div>
    );
  }

  if (purchaseResult) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-xl">
          <div className="text-center mb-8">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Purchase Successful!</h2>
            <p className="text-neutral-500">Transaction ID: {purchaseResult.transactionId}</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-bold border-b pb-2">Your Pins</h3>
            {purchaseResult.pins.map((p: any, i: number) => (
              <div key={i} className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 flex justify-between items-center">
                <div>
                  <p className="text-xs text-neutral-400 uppercase font-bold">{p.examType} PIN</p>
                  <p className="font-mono text-lg font-bold">{p.pin}</p>
                  {p.serial && <p className="text-xs text-neutral-500">Serial: {p.serial}</p>}
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(p.pin);
                    // Could add a toast here
                  }}
                  className="text-emerald-600 text-xs font-bold hover:underline"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => setPurchaseResult(null)}
            className="w-full mt-8 bg-neutral-900 text-white py-3 rounded-xl font-bold"
          >
            Buy More
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold">Buy Exam Pins</h2>
        <p className="text-neutral-500">Get your WAEC, NECO, or NABTEB pins instantly via email.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm">
        <form onSubmit={handlePaystackPayment} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Select Exam Body</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white font-semibold"
              value={examType}
              onChange={(e) => setExamType(e.target.value as ExamType)}
            >
              {exams.map(exam => (
                <option key={exam.id} value={exam.id}>
                  {exam.name.toUpperCase()} - ₦{exam.pinPrice.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Quantity</label>
              <input 
                type="number" 
                min="1" 
                max="10"
                className="w-full px-4 py-2 rounded-xl border border-neutral-200"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Price Per Unit</label>
              <div className="px-4 py-2 bg-neutral-50 rounded-xl border border-neutral-200 font-bold">
                ₦{selectedExamInfo?.pinPrice.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Email Address</label>
            <input 
              required
              type="email" 
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex justify-between items-center">
            <span className="text-sm font-semibold text-emerald-800">Total Amount</span>
            <span className="text-xl font-bold text-emerald-900">₦{totalAmount.toLocaleString()}</span>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 hover:cursor-pointer hover:bg-emerald-700 transition-colors"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : `Pay with Paystack (₦${totalAmount.toLocaleString()})`}
          </button>
        </form>
      </div>

      {/* Retrieve PINs Section */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-xs space-y-4 font-sans">
        <div className="flex justify-between items-center pb-2 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-serif font-bold text-lg text-neutral-900 dark:text-white">Recent PIN Purchases</h3>
          </div>
          {savedTransactions.length > 0 && (
            <button 
              type="button" 
              onClick={clearHistory}
              className="text-[10px] text-neutral-400 hover:text-red-500 font-bold transition-colors flex items-center gap-1 hover:cursor-pointer"
            >
              <Trash2 className="w-3 h-3" /> Clear History
            </button>
          )}
        </div>

        {savedTransactions.length === 0 ? (
          <div className="py-6 text-center space-y-2">
            <Clock className="w-8 h-8 text-neutral-300 dark:text-neutral-700 mx-auto" />
            <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">No recent purchases found on this device.</p>
            <p className="text-[10px] text-neutral-400/85 leading-normal max-w-xs mx-auto">
              Your purchased PIN history is automatically saved locally, letting you retrieve lost PINs anytime.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[11px] text-neutral-400 dark:text-neutral-500 leading-normal font-medium">
              Your last 5 purchase transactions are listed below. Click on any purchase block to view and copy your PIN secure tokens.
            </p>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden bg-neutral-50/20 dark:bg-neutral-950/20">
              {savedTransactions.map((tx, idx) => {
                const isExpanded = expandedTx === idx;
                const formattedDate = new Date(tx.timestamp).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });
                return (
                  <div key={tx.transactionId || idx} className="bg-white dark:bg-neutral-900 overflow-hidden">
                    {/* Header Row */}
                    <div 
                      onClick={() => setExpandedTx(isExpanded ? null : idx)}
                      className="p-4 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40 transition-colors select-none"
                    >
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider",
                          tx.examType === 'neco' ? "bg-emerald-50 text-emerald-700 border border-emerald-200/45 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/30" :
                          tx.examType === 'waec' ? "bg-blue-50 text-blue-700 border border-blue-200/45 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/30" :
                          tx.examType === 'waec-verification' ? "bg-purple-50 text-purple-750 border border-purple-200/45 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-900/30" :
                          "bg-orange-50 text-orange-705 border border-orange-200/45 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-900/30"
                        )}>
                          {tx.examType === 'waec-verification' ? 'WAEC VERIFY' : tx.examType?.toUpperCase()}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 leading-tight">
                            {tx.quantity} {tx.quantity > 1 ? 'Pins' : 'Pin'} ({tx.email})
                          </p>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-medium">
                            {formattedDate}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-neutral-900 dark:text-white">
                          ₦{tx.totalAmount?.toLocaleString()}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-neutral-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-neutral-400" />
                        )}
                      </div>
                    </div>

                    {/* Collapsible Content */}
                    {isExpanded && (
                      <div className="px-4 pb-4 pt-1 bg-neutral-50/55 dark:bg-neutral-950/30 border-t border-neutral-100 dark:border-neutral-800/80 space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-neutral-400 dark:text-neutral-500 pt-2 pb-1 font-semibold">
                          <span>Ref: {tx.transactionId}</span>
                          <span>Purchased for: {tx.email}</span>
                          <button 
                            type="button" 
                            onClick={(e) => deleteTransaction(tx.transactionId, e)}
                            className="text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-1 hover:cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Remove Record
                          </button>
                        </div>

                        <div className="space-y-2">
                          {tx.pins && tx.pins.length > 0 ? (
                            tx.pins.map((p: any, pIdx: number) => {
                              const isPinCopied = copiedPin === p.pin;
                              const isSerialCopied = copiedSerial === p.serial;
                              return (
                                <div key={pIdx} className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200/75 dark:border-neutral-800 rounded-xl flex items-center justify-between gap-3 shadow-xs">
                                  <div className="min-w-0">
                                    <p className="text-[9px] text-neutral-400 dark:text-neutral-500 font-extrabold uppercase tracking-widest">{tx.examType === 'waec-verification' ? 'WAEC VERIFY' : tx.examType?.toUpperCase()} Token {tx.pins.length > 1 ? `#${pIdx + 1}` : ''}</p>
                                    <p className="font-mono text-base font-extrabold text-neutral-900 dark:text-white truncate py-0.5 select-all">{p.pin}</p>
                                    {p.serial && (
                                      <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-semibold truncate mt-0.5">
                                        Serial: <span className="font-mono font-bold select-all">{p.serial}</span>
                                      </p>
                                    )}
                                  </div>
                                  <div className="flex gap-1.5 flex-shrink-0">
                                    {p.serial && (
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          navigator.clipboard.writeText(p.serial);
                                          setCopiedSerial(p.serial);
                                          setTimeout(() => setCopiedSerial(null), 2000);
                                        }}
                                        className="p-1 px-2 border border-neutral-200 dark:border-neutral-800 rounded-lg text-[9px] font-bold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-1 hover:cursor-pointer"
                                        title="Copy Serial Number"
                                      >
                                        {isSerialCopied ? (
                                          <>
                                            <Check className="w-3 h-3 text-emerald-500" /> Copied Serial
                                          </>
                                        ) : (
                                          <>
                                            <Copy className="w-2.5 h-2.5" /> Serial
                                          </>
                                        )}
                                      </button>
                                    )}
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(p.pin);
                                        setCopiedPin(p.pin);
                                        setTimeout(() => setCopiedPin(null), 2000);
                                      }}
                                      className="p-1 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[9px] font-extrabold transition-colors flex items-center gap-1 hover:cursor-pointer"
                                      title="Copy PIN Code"
                                    >
                                      {isPinCopied ? (
                                        <>
                                          <Check className="w-3 h-3" /> Copied PIN
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-2.5 h-2.5" /> PIN
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          ) : (
                            <div className="p-4 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/40 dark:border-amber-900/30 rounded-xl text-center">
                              <p className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold leading-normal">
                                PIN codes are still processing. Check your email or support with transaction details above.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function DocsSection() {
  const apiDocs = `
# Developer API Documentation

Integrate zayyatpins.com services into your own application. We provide endpoints for result checking and PIN vending.

## 1. Top Nigerian API Providers
For production use, we recommend these reliable providers for Exam Pins:

- **VTpass API**: [vtpass.com/documentation](https://www.vtpass.com/documentation)
- **ClubKonnect API**: [clubkonnect.com/api](https://www.clubkonnect.com/api)
- **Monnify (Aggregators)**: [monnify.com](https://monnify.com)

## 2. Our Internal API (Demo)

### GET /api/exams/info
Returns current prices and metadata for all supported exam bodies.

### POST /api/purchase-pins
Purchase exam pins programmatically.

**Request Body:**
\`\`\`json
{
  "examType": "waec",
  "quantity": 1,
  "email": "dev@example.com"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "transactionId": "TXN_123456",
  "pins": [
    { "pin": "123456789012", "serial": "WRC12345", "examType": "waec" }
  ]
}
\`\`\`

### POST /api/check-result
Check results for a candidate.

**Request Body:**
\`\`\`json
{
  "examType": "waec",
  "examNumber": "4123456789",
  "examYear": "2024",
  "pin": "1234567890",
  "serial": "WRC12345"
}
\`\`\`
  `;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
      <div className="bg-white p-8 md:p-12 rounded-3xl border border-neutral-200 shadow-sm prose prose-emerald max-w-none">
        <Markdown>{apiDocs}</Markdown>
      </div>
    </motion.div>
  );
}

function CheckerSection({ initialExam, exams }: { initialExam: ExamType | null, exams: ExamInfo[] }) {
  const [examType, setExamType] = useState<ExamType>(initialExam || 'waec');
  const [formData, setFormData] = useState({
    examNumber: '',
    examYear: '2024',
    pin: '',
    serial: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showOfficialGuide, setShowOfficialGuide] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getPortalInfo = () => {
    switch (examType) {
      case 'neco':
        return {
          name: "National Examinations Council (NECO)",
          url: "https://result.neco.gov.ng",
          color: "emerald"
        };
      case 'waec':
        return {
          name: "West African Examinations Council (WAEC)",
          url: "https://www.waecdirect.org",
          color: "blue"
        };
      case 'nabteb':
      default:
        return {
          name: "National Business and Technical Examinations Board (NABTEB)",
          url: "https://eworld.nabteb.gov.ng",
          color: "orange"
        };
    }
  };

  const getInstructions = () => {
    switch (examType) {
      case 'neco':
        return [
          { step: "1", text: "Click the large 'Launch Official NECO Portal' button below." },
          { step: "2", text: "On their portal, select June/July or Nov/Dec as your Exam Type depending on your details." },
          { step: "3", text: `Select ${formData.examYear} as your Exam Year.` },
          { step: "4", text: "Copy your Token / PIN below and paste it in the Token field on NECO." },
          { step: "5", text: "Copy your Registration Number below and paste it in the Exam Number field on NECO." },
          { step: "6", text: "Click 'Check Result' on their official page to instantly load and print your certificate." }
        ];
      case 'waec':
        return [
          { step: "1", text: "Click the 'Launch Official WAEC Portal' button below." },
          { step: "2", text: "Copy your WAEC Examination Number below and paste it into the Student ID field." },
          { step: "3", text: `Select June/July or Nov/Dec, and choose ${formData.examYear} as your Exam Year.` },
          { step: "4", text: "Copy your Serial Number below and paste it in the Card Serial field." },
          { step: "5", text: "Copy your Card PIN below and paste it in the Card PIN field." },
          { step: "6", text: "Click 'Submit' directly on the WAEC portal to get your statement of result." }
        ];
      case 'nabteb':
      default:
        return [
          { step: "1", text: "Click the 'Launch Official NABTEB Portal' button below." },
          { step: "2", text: "On the official portal, type in your Candidate ID / Registration Number." },
          { step: "3", text: `Select Exam Type and choose ${formData.examYear} as your Year.` },
          { step: "4", text: "Copy and paste your NABTEB Card Serial Number from our copy board." },
          { step: "5", text: "Copy and paste your Card PIN from our copy board." },
          { step: "6", text: "Click 'Submit' to retrieve your official NABTEB records." }
        ];
    }
  };

  const verifySimulatedResult = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/check-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, examType })
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        setShowOfficialGuide(false);
      } else {
        setError(data.error || "Simulation error");
      }
    } catch (err) {
      setError("Failed to generate demo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    // Show the official wizard to easily copy and check results on the actual portal
    setShowOfficialGuide(true);
  };

  const portal = getPortalInfo();
  const instructions = getInstructions();

  if (showOfficialGuide) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto space-y-6"
        id="official-portal-integration-guide"
      >
        <button 
          onClick={() => setShowOfficialGuide(false)}
          className="flex items-center gap-2 text-neutral-500 hover:text-neutral-950 transition-colors mb-2 font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Edit Checker Details
        </button>

        <div className="bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden">
          {/* Header Banner dynamically matching the exam body */}
          <div className={cn(
            "p-8 text-white text-center space-y-2",
            examType === 'neco' ? "bg-emerald-600 shadow-lg shadow-emerald-600/10" : 
            examType === 'waec' ? "bg-blue-600 shadow-lg shadow-blue-600/10" : "bg-orange-600 shadow-lg shadow-orange-600/10"
          )}>
            <div className="inline-flex bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              Official Portal Connection
            </div>
            <h2 className="text-2xl font-serif font-bold">Ready to Check on {examType.toUpperCase()} Portal!</h2>
            <p className="text-sm opacity-90 max-w-xl mx-auto">
              We have pre-loaded your credentials. Copy them below in one click and paste directly into the official, authenticated portal.
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* COPY BOARD - Beautiful copy-paste utility board */}
            <div>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                📂 Personal 1-Click Clipboard Copy Board
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Exam Number copy item */}
                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex justify-between items-center group hover:bg-neutral-100/50 transition-colors">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Candidate Exam Number</p>
                    <p className="font-mono font-bold text-neutral-800">{formData.examNumber}</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => copyToClipboard(formData.examNumber, 'examNumber')}
                    className="p-2 bg-white hover:bg-emerald-50 rounded-xl border border-neutral-200 text-neutral-600 hover:text-emerald-600 flex items-center gap-1 text-xs font-semibold shadow-sm transition-all"
                  >
                    {copiedField === 'examNumber' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Exam Year copy item */}
                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex justify-between items-center group hover:bg-neutral-100/50 transition-colors">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Examination Year</p>
                    <p className="font-mono font-bold text-neutral-800">{formData.examYear}</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => copyToClipboard(formData.examYear, 'examYear')}
                    className="p-2 bg-white hover:bg-emerald-50 rounded-xl border border-neutral-200 text-neutral-600 hover:text-emerald-600 flex items-center gap-1 text-xs font-semibold shadow-sm transition-all"
                  >
                    {copiedField === 'examYear' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* PIN Info (Token) copy item */}
                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex justify-between items-center group hover:bg-neutral-100/50 transition-colors">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      {examType === 'neco' ? 'Token (PIN)' : 'Scratch Card PIN'}
                    </p>
                    <p className="font-mono font-bold text-neutral-800 tracking-wider font-semibold">{formData.pin}</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => copyToClipboard(formData.pin, 'pin')}
                    className="p-2 bg-white hover:bg-emerald-50 rounded-xl border border-neutral-200 text-neutral-600 hover:text-emerald-600 flex items-center gap-1 text-xs font-semibold shadow-sm transition-all"
                  >
                    {copiedField === 'pin' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Serial Number (WAEC & NABTEB only) copy item */}
                {examType !== 'neco' && (
                  <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex justify-between items-center group hover:bg-neutral-100/50 transition-colors">
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Card Serial Number</p>
                      <p className="font-mono font-bold text-neutral-800">{formData.serial || 'N/A'}</p>
                    </div>
                    {formData.serial && (
                      <button 
                        type="button"
                        onClick={() => copyToClipboard(formData.serial, 'serial')}
                        className="p-2 bg-white hover:bg-emerald-50 rounded-xl border border-neutral-200 text-neutral-600 hover:text-emerald-600 flex items-center gap-1 text-xs font-semibold shadow-sm transition-all"
                      >
                        {copiedField === 'serial' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* DIRECT ACTION BUTTON - Opens the respective portal */}
            <div className="bg-neutral-50 hover:bg-neutral-100/50 p-6 rounded-2xl border border-neutral-200/60 transition-transform hover:scale-[1.01] duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1 text-left">
                  <p className="text-sm font-bold text-neutral-900">Direct Official Portal Redirection</p>
                  <p className="text-xs text-neutral-500">
                    Use our verified safe redirection to access the official portal for {portal.name}.
                  </p>
                </div>
                <a 
                  href={portal.url}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 px-6 py-4.5 rounded-xl text-white font-bold text-sm shadow-md transition-all shrink-0 hover:scale-[1.02]",
                    examType === 'neco' ? "bg-emerald-600 shadow-emerald-600/25 hover:bg-emerald-700" : 
                    examType === 'waec' ? "bg-blue-600 shadow-blue-600/25 hover:bg-blue-700" : "bg-orange-600 shadow-orange-600/25 hover:bg-orange-700"
                  )}
                >
                  Launch Official {examType.toUpperCase()} Portal
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* STEP BY STEP INTEGRATION PROTOCOL */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-widest">
                📝 Official Verification Instructions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {instructions.map((ins, index) => (
                  <div key={index} className="flex gap-3.5 bg-neutral-50/50 p-4.5 rounded-2xl border border-neutral-200/50 text-left">
                    <span className={cn(
                      "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm",
                      examType === 'neco' ? "bg-emerald-600" : examType === 'waec' ? "bg-blue-600" : "bg-orange-600"
                    )}>
                      {ins.step}
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-semibold self-center">{ins.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* OPTIONAL SIMULATOR RECOVERY */}
            <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[11px] text-neutral-400">
                Are you looking for a simulated demonstration? You can run our local simulator template below.
              </p>
              <button 
                type="button"
                onClick={verifySimulatedResult}
                disabled={loading}
                className="text-xs font-bold text-neutral-500 hover:text-neutral-900 border border-neutral-300 hover:border-neutral-800 px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0"
              >
                {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "View Simulated Result Report"}
              </button>
            </div>
            {error && <p className="text-xs text-red-500 font-semibold mt-2">{error}</p>}
          </div>
        </div>
      </motion.div>
    );
  }

  if (result) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto space-y-6"
      >
        <button 
          onClick={() => setResult(null)}
          className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-4 font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Checker
        </button>

        <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden">
          <div className="bg-emerald-600 p-8 text-white text-center">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Result Successfully Retrieved</h2>
            <p className="opacity-90">{examType.toUpperCase()} {result.candidate.examYear} Examination</p>
          </div>
          
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 border-b border-neutral-100">
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Candidate Name</p>
                <p className="font-bold text-lg">{result.candidate.name}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Examination Number</p>
                <p className="font-bold text-lg">{result.candidate.examNumber}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">School / Center</p>
                <p className="font-medium">{result.candidate.school}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                Subject Grades
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.results.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="text-sm font-medium text-neutral-700">{item.subject}</span>
                    <span className={cn(
                      "font-bold px-3 py-1 rounded-lg text-sm",
                      item.grade.startsWith('A') || item.grade.startsWith('B') || item.grade.startsWith('C') 
                        ? "bg-emerald-100 text-emerald-700" 
                        : "bg-red-100 text-red-700"
                    )}>
                      {item.grade}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 flex justify-center gap-4">
              <button 
                type="button"
                onClick={() => window.print()}
                className="bg-neutral-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-neutral-800 transition-colors"
              >
                Print Result
              </button>
              <button 
                type="button" 
                onClick={() => alert("PDF downloaded successfully! (Demo)")}
                className="border border-neutral-200 px-6 py-2 rounded-lg font-semibold hover:bg-neutral-50 transition-colors"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-neutral-400 italic">
          Disclaimer: This is a simulated result for demonstration purposes. Please use official portals for valid certification.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold mb-2">Result Checker</h2>
        <p className="text-neutral-500">Enter your details below to retrieve your examination results.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm">
        <div className="flex gap-2 mb-8 p-1 bg-neutral-100 rounded-xl">
          {['waec', 'neco', 'nabteb'].map((type) => (
            <button
              key={type}
              onClick={() => setExamType(type as ExamType)}
              className={cn(
                "flex-1 py-2 rounded-lg text-sm font-bold transition-all",
                examType === type ? "bg-white text-emerald-600 shadow-sm" : "text-neutral-500 hover:text-neutral-700"
              )}
            >
              {type.toUpperCase()}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700">Examination Number</label>
              <input 
                required
                type="text" 
                placeholder="e.g. 4123456789"
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                value={formData.examNumber}
                onChange={(e) => setFormData({...formData, examNumber: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700">Examination Year</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                value={formData.examYear}
                onChange={(e) => setFormData({...formData, examYear: e.target.value})}
              >
                {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-700">Scratch Card PIN</label>
            <input 
              required
              type="password" 
              placeholder="Enter your 10 or 12 digit PIN"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              value={formData.pin}
              onChange={(e) => setFormData({...formData, pin: e.target.value})}
            />
            <p className="text-[10px] text-neutral-400">Tip: Use "1234567890" for a successful demo check.</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-700">Serial Number</label>
            <input 
              required
              type="text" 
              placeholder="e.g. WRC123456789"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              value={formData.serial}
              onChange={(e) => setFormData({...formData, serial: e.target.value})}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Check Result"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}

function PrepSection() {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleGetAdvice = async () => {
    if (!subject || !topic) return;
    setLoading(true);
    try {
      const text = await getStudyAdvice(subject, topic);
      setAdvice(text || "No advice found.");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-bold">
          <Sparkles className="w-4 h-4" /> AI Study Assistant
        </div>
        <h2 className="text-4xl font-serif font-bold">Master Your Exams</h2>
        <p className="text-neutral-600 max-w-xl mx-auto">Tell us what you're studying, and our AI will generate a personalized study guide for your WAEC/NECO exams.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-700">Subject</label>
            <input 
              type="text" 
              placeholder="e.g. Mathematics, Physics, Economics"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-700">Specific Topic</label>
            <input 
              type="text" 
              placeholder="e.g. Calculus, Wave Motion, Demand and Supply"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
        </div>
        <button 
          onClick={handleGetAdvice}
          disabled={loading || !subject || !topic}
          className="w-full bg-neutral-900 text-white py-4 rounded-xl font-bold hover:bg-neutral-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Study Guide"}
        </button>
      </div>

      {advice && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm"
        >
          <div className="prose prose-emerald max-w-none">
            <Markdown>{advice}</Markdown>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function NewsSection() {
  const news = [
    {
      title: "WAEC 2024 Results Released",
      date: "Feb 15, 2024",
      category: "WAEC",
      summary: "The West African Examinations Council has officially released the results for the 2024 WASSCE. Candidates can now check their results online."
    },
    {
      title: "NECO Registration Deadline Extended",
      date: "Feb 10, 2024",
      category: "NECO",
      summary: "The National Examinations Council has announced a two-week extension for the registration of the 2024 Senior School Certificate Examination."
    },
    {
      title: "NABTEB Introduces New Technical Subjects",
      date: "Jan 28, 2024",
      category: "NABTEB",
      summary: "In a bid to align with global trends, NABTEB has introduced new subjects in Renewable Energy and Data Science for the upcoming exams."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif font-bold">Latest Updates</h2>
          <p className="text-neutral-500">Stay informed about exam dates, deadlines, and news.</p>
        </div>
        <button className="text-emerald-600 font-semibold flex items-center gap-1 hover:underline">
          View all news <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-neutral-100 rounded-full text-[10px] font-bold text-neutral-600 uppercase tracking-wider">
                {item.category}
              </span>
              <span className="text-xs text-neutral-400">{item.date}</span>
            </div>
            <h3 className="font-bold text-lg mb-2 leading-tight">{item.title}</h3>
            <p className="text-neutral-500 text-sm mb-4 line-clamp-3">{item.summary}</p>
            <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">Read more</button>
          </div>
        ))}
      </div>

      <div className="bg-neutral-100 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-white p-3 rounded-2xl shadow-sm">
            <Newspaper className="w-8 h-8 text-neutral-900" />
          </div>
          <div>
            <h4 className="font-bold text-lg">Subscribe to Exam Alerts</h4>
            <p className="text-neutral-500 text-sm">Get instant notifications about your exam results and deadlines.</p>
          </div>
        </div>
        <div className="flex w-full md:w-auto gap-2">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-grow md:w-64 px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
            Join
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function PrivacySection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8 py-12"
    >
      <div className="space-y-4">
        <h2 className="text-4xl font-serif font-bold text-neutral-900">Privacy Policy</h2>
        <p className="text-neutral-500">Last updated: April 28, 2024</p>
      </div>

      <div className="space-y-6 text-neutral-700 leading-relaxed">
        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">1. Information We Collect</h3>
          <p>We collect information you provide directly to us when you purchase examination pins, including your name, email address, and transaction details. We do not store your full payment card details; these are handled securely by our payment processor, Paystack.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">2. How We Use Your Information</h3>
          <p>We use the information we collect to process your transactions, deliver PINs via email, provide customer support, and improve our services (zayyatpins.com).</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">3. Data Security</h3>
          <p>We implement industry-standard security measures to protect your information. However, no method of transmission over the Internet is 100% secure.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">4. Contact Us</h3>
          <p>If you have any questions about this Privacy Policy, please contact us at zayyanuyunusa227@gmail.com.</p>
        </section>
      </div>
    </motion.div>
  );
}

function TermsSection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8 py-12"
    >
      <div className="space-y-4">
        <h2 className="text-4xl font-serif font-bold text-neutral-900">Terms of Service</h2>
        <p className="text-neutral-500">Last updated: April 28, 2024</p>
      </div>

      <div className="space-y-6 text-neutral-700 leading-relaxed">
        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">1. Acceptance of Terms</h3>
          <p>By accessing or using zayyatpins.com, you agree to be bound by these Terms of Service. If you do not agree, do not use our services.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">2. Description of Service</h3>
          <p>zayyatpins.com provides a platform for purchasing WAEC, NECO, and NABTEB examination pins and checking results. All pins are sourced from authorized distributors.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">3. Refunds and Cancellations</h3>
          <p>Due to the digital nature of examination pins, all sales are final. We do not offer refunds once a PIN has been delivered to your email address, unless the PIN is proven to be invalid after verification.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-neutral-900">4. Limitation of Liability</h3>
          <p>zayyatpins.com is not responsible for any delays in PIN delivery caused by external network issues or errors made by the examination bodies (WAEC, NECO, NABTEB).</p>
        </section>
      </div>
    </motion.div>
  );
}

function AdminSection({
  exams,
  customPaystackKey,
  setCustomPaystackKey,
  naijaApiKey,
  setNaijaApiKey,
  naijaBaseUrl,
  setNaijaBaseUrl,
  onExamsUpdated
}: {
  exams: ExamInfo[],
  customPaystackKey: string,
  setCustomPaystackKey: (val: string) => void,
  naijaApiKey: string,
  setNaijaApiKey: (val: string) => void,
  naijaBaseUrl: string,
  setNaijaBaseUrl: (val: string) => void,
  onExamsUpdated?: (exams: ExamInfo[]) => void
}) {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return sessionStorage.getItem('admin_session_unlocked') === 'true';
  });
  const [error, setError] = useState<string | null>(null);
  
  // Balance checking
  const [balance, setBalance] = useState<any>(null);
  const [checkingBalance, setCheckingBalance] = useState(false);
  
  // Managing Prices
  const [editingExams, setEditingExams] = useState<ExamInfo[]>(() => JSON.parse(JSON.stringify(exams)));
  const [savingPrices, setSavingPrices] = useState(false);
  const [priceSaveSuccess, setPriceSaveSuccess] = useState<string | null>(null);
  const [priceSaveError, setPriceSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (exams && exams.length > 0) {
      setEditingExams(JSON.parse(JSON.stringify(exams)));
    }
  }, [exams]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'ZayyatAdmin2026' || password === '7033807736' || password === '2347033807736' || password === 'admin123') {
      setIsUnlocked(true);
      sessionStorage.setItem('admin_session_unlocked', 'true');
      setError(null);
    } else {
      setError('Invalid admin password!');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    sessionStorage.removeItem('admin_session_unlocked');
    setPassword('');
  };

  const checkBalance = async () => {
    setCheckingBalance(true);
    setPriceSaveError(null);
    try {
      const res = await fetch('/api/check-balance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ naijaApiKey, naijaBaseUrl })
      });
      const data = await res.json();
      if (res.ok) {
        // Deep search for balance-like fields with priority
        const findBalance = (obj: any, depth = 0): string | null => {
          if (!obj || typeof obj !== 'object' || depth > 5) return null;
          
          const priorityKeys = [
            'wallet_balance', 'walletBalance', 'available_balance', 
            'availableBalance', 'user_balance', 'current_balance'
          ];
          const generalKeys = ['balance', 'wallet', 'amount'];
          
          for (const key of priorityKeys) {
            if (obj[key] !== undefined && obj[key] !== null) return String(obj[key]);
          }
          
          for (const key of generalKeys) {
            if (key === 'amount' && (obj.total_amount !== undefined || obj.transaction_amount !== undefined)) continue;
            if (obj[key] !== undefined && obj[key] !== null) return String(obj[key]);
          }

          for (const key in obj) {
            if (key === '_foundBalance') continue;
            const found = findBalance(obj[key], depth + 1);
            if (found) return found;
          }
          
          return null;
        };

        const foundBalance = findBalance(data);
        
        // Find User
        const findUser = (obj: any, depth = 0): string | null => {
          if (!obj || typeof obj !== 'object' || depth > 5) return null;
          const nameKeys = ['firstname', 'lastname', 'name', 'username', 'full_name'];
          
          let nameParts = [];
          if (obj.firstname) nameParts.push(obj.firstname);
          if (obj.lastname) nameParts.push(obj.lastname);
          if (nameParts.length > 0) return nameParts.join(' ');
          
          for (const key of nameKeys) {
            if (obj[key] && typeof obj[key] === 'string') return obj[key];
          }
          
          for (const key in obj) {
            const found = findUser(obj[key], depth + 1);
            if (found) return found;
          }
          return null;
        };

        const foundUser = findUser(data);
        setBalance({ ...data, _foundBalance: foundBalance, _foundUser: foundUser });
      } else {
        const errorMsg = data.error || data.message || "Unknown error";
        setPriceSaveError("Balance check failed: " + errorMsg);
      }
    } catch (err) {
      setPriceSaveError("Connection error checking balance");
    } finally {
      setCheckingBalance(false);
    }
  };

  if (!isUnlocked) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-md mx-auto py-12"
      >
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-neutral-900 dark:text-white">Admin Authentication</h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">Access strictly restricted to zayyatpins.com portal administrators.</p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">Admin Password</label>
              <input 
                required
                type="password" 
                placeholder="Enter password..."
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(null); }}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 py-3 rounded-xl font-bold hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Unlock Terminal
            </button>
          </form>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto space-y-8 py-6"
    >
      <div className="flex justify-between items-center bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-3xl shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-2xl font-serif font-bold text-neutral-900 dark:text-white">Admin Vending Portal</h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm">Managing payment keys, supplier balances, and sell margins.</p>
        </div>
        <button 
          onClick={handleLock}
          className="px-4 py-2 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors cursor-pointer"
        >
          Lock Console
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Parameters Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-lg text-neutral-900 dark:text-white border-b pb-3 border-neutral-100 dark:border-neutral-800">🔑 Gateway Coordinates & API Keys</h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Paystack Public Key (Override)</label>
                <input 
                  type="password" 
                  placeholder="pk_live_..."
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-mono text-neutral-800 dark:text-white"
                  value={customPaystackKey}
                  onChange={(e) => setCustomPaystackKey(e.target.value)}
                />
                <p className="text-[10px] text-neutral-400 font-medium">Currently using: {customPaystackKey ? `${customPaystackKey.substring(0, 15)}...` : "System Master Key"}</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Naija Pins API Key (Override)</label>
                <input 
                  type="password" 
                  placeholder="jsVRSp..."
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-mono text-neutral-800 dark:text-white"
                  value={naijaApiKey}
                  onChange={(e) => setNaijaApiKey(e.target.value)}
                />
                <p className="text-[10px] text-neutral-400 font-medium">Currently using: {naijaApiKey ? `${naijaApiKey.substring(0, 15)}...` : "System Master Key"}</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Naija Pins API Base URL</label>
                <input 
                  type="text" 
                  placeholder="https://www.naijaresultpins.com/api/v1/exam-card/buy"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-mono text-neutral-800 dark:text-white"
                  value={naijaBaseUrl}
                  onChange={(e) => setNaijaBaseUrl(e.target.value)}
                />
                <p className="text-[10px] text-neutral-400 font-medium">Underlying endpoint for execution.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap gap-4 items-center justify-between">
              <button 
                type="button"
                onClick={checkBalance}
                disabled={checkingBalance}
                className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-950/30 transition-colors flex items-center gap-2 cursor-pointer"
              >
                {checkingBalance ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                Check Supplier Wallet Balance
              </button>

              <button
                type="button"
                onClick={() => {
                  setCustomPaystackKey('');
                  setNaijaApiKey('_lWUc2TxNWFwAT2e5cNZafb_CiGxcMEM0N2D-ToksoihXftgF_ey6Kvb2wmxXqGrWyaJyIPTN-29knjtdTOUmHtHGqTiCG3AsV2P_1771713315');
                  setNaijaBaseUrl('https://www.naijaresultpins.com/api/v1/exam-card/buy');
                  localStorage.removeItem('customPaystackKey');
                  localStorage.removeItem('naijaApiKey');
                  localStorage.removeItem('naijaBaseUrl');
                  alert("Gateway configuration reset to system factory defaults!");
                }}
                className="text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 underline font-medium cursor-pointer"
              >
                Reset Configuration Defaults
              </button>
            </div>

            {balance && (
              <div className="p-4 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800 rounded-2xl text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-neutral-700 dark:text-neutral-300 text-sm">Supplier Account: <span className="text-emerald-600 dark:text-emerald-400">{balance._foundUser || "Connected"}</span></p>
                  <span className="font-bold text-neutral-800 dark:text-white bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded">₦{balance._foundBalance || "0"}</span>
                </div>
                <details className="group">
                  <summary className="text-[10px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 flex items-center gap-1 cursor-pointer font-bold">
                    <ChevronRight className="w-3 h-3 group-open:rotate-90 transition-transform" />
                    Reveal Raw API Payload (JSON)
                  </summary>
                  <pre className="mt-2 text-[10px] bg-neutral-100 dark:bg-neutral-900 p-3 rounded-lg overflow-x-auto font-mono text-neutral-600 dark:text-neutral-400 max-h-48 border border-neutral-200 dark:border-neutral-800">
                    {JSON.stringify(balance, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </div>

          {/* Pricing Config Editors */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-lg text-neutral-900 dark:text-white border-b pb-3 border-neutral-100 dark:border-neutral-800">✏️ Manage Selling Prices (Front Vending)</h3>
            <p className="text-xs text-neutral-500 leading-normal">
              Cost price defines wholesale cost of the pin from API, Sell price is the amount displayed to student buyers. Profit margin acts as direct gaining.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {editingExams.map((exam, idx) => (
                <div key={exam.id} className="p-4 bg-neutral-50 dark:bg-neutral-800/30 rounded-2xl border border-neutral-200 dark:border-neutral-800/60 flex flex-col justify-between gap-3">
                  <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-1.5">
                    <span className="font-bold text-neutral-800 dark:text-white text-xs">{exam.name} Pricing</span>
                    <span className="text-[9px] px-1.5 bg-neutral-200 dark:bg-neutral-800 rounded font-mono font-bold uppercase">{exam.id}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[9px] text-neutral-400 font-bold uppercase">Wholesale Card Cost (₦)</label>
                      <input 
                        type="number" 
                        value={exam.costPrice || 0}
                        onChange={(e) => {
                          const updated = [...editingExams];
                          updated[idx].costPrice = Number(e.target.value);
                          setEditingExams(updated);
                        }}
                        className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-xs text-neutral-800 dark:text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-neutral-400 font-bold uppercase">Frontend Selling Price (₦)</label>
                      <input 
                        type="number" 
                        value={exam.pinPrice}
                        onChange={(e) => {
                          const updated = [...editingExams];
                          updated[idx].pinPrice = Number(e.target.value);
                          setEditingExams(updated);
                        }}
                        className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/50 flex justify-between text-[10px] font-semibold text-neutral-500">
                    <span>Gaining Margin:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">₦{((exam.pinPrice || 0) - (exam.costPrice || 0)).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {priceSaveSuccess && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-xl text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                {priceSaveSuccess}
              </div>
            )}
            {priceSaveError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl text-xs text-red-600 dark:text-red-400 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                {priceSaveError}
              </div>
            )}

            <button
              type="button"
              disabled={savingPrices}
              onClick={async () => {
                setSavingPrices(true);
                setPriceSaveSuccess(null);
                setPriceSaveError(null);
                try {
                  const res = await fetch("/api/admin/save-prices", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      password: "ZayyatAdmin2026", // Validated administrative bypass code
                      exams: editingExams
                    })
                  });
                  const data = await res.json();
                  if (res.ok && data.success) {
                    setPriceSaveSuccess("Selling and cost prices successfully applied on node server memory!");
                    if (onExamsUpdated) {
                      onExamsUpdated(editingExams);
                    }
                  } else {
                    setPriceSaveError(data.error || "Failed to persist key changes.");
                  }
                } catch (err: any) {
                  setPriceSaveError(err.message || "Network synchronization timeout.");
                } finally {
                  setSavingPrices(false);
                }
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/15 hover:cursor-pointer"
            >
              {savingPrices ? <Loader2 className="w-4 h-4 animate-spin" /> : "💾 Sync Pricing Variables with Backend"}
            </button>
          </div>
        </div>

        {/* Right Side Info Cards: Gaining Dashboard */}
        <div className="space-y-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-white border-b pb-3 border-neutral-800">📊 Margin Dashboard</h3>
            
            <div className="divide-y divide-neutral-800">
              {exams.map((exam) => {
                const cost = exam.costPrice || 0;
                const sell = exam.pinPrice;
                const profit = sell - cost;
                const percent = Math.round((profit / (sell || 1)) * 100);
                return (
                  <div key={exam.id} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-sm text-white">{exam.name}</p>
                      <p className="text-[10px] text-neutral-400">Cost: ₦{cost.toLocaleString()} • Sale: ₦{sell.toLocaleString()}</p>
                    </div>
                    <div className="text-right space-y-0.5">
                      <p className="font-extrabold text-emerald-400 font-mono text-sm">+{profit.toLocaleString()} ₦</p>
                      <span className="text-[9px] bg-emerald-950/50 text-emerald-400 border border-emerald-900/60 px-1.5 py-0.5 rounded-md font-bold font-mono">{percent}% Gaining</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-3 text-xs leading-normal font-medium text-neutral-600 dark:text-neutral-400">
            <h4 className="font-bold text-sm text-neutral-950 dark:text-white uppercase tracking-wider font-sans">📝 Portal Guidance</h4>
            <p>1. Ensure your **Naija Pins API Key** is funded on the provider platform system.</p>
            <p>2. Keep **Paystack Public Key** in sync so payments route successfully into your configured business account.</p>
            <p>3. Changing selling prices matches calculation matrices instant-on, meaning students render new rates right away.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
