'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import Image from 'next/image';
import { 
  Link as LinkIcon, 
  Layout, 
  BarChart3, 
  Smartphone, 
  Palette, 
  Zap, 
  CheckCircle2, 
  ChevronDown, 
  Instagram, 
  Twitter, 
  Github, 
  Linkedin, 
  Plus, 
  GripVertical, 
  Trash2, 
  Image as ImageIcon,
  Moon,
  Sun,
  Monitor,
  ArrowRight,
  Star,
  Menu,
  X
} from 'lucide-react';

// --- Types & Constants ---

type ThemeType = 'light' | 'dark' | 'purple' | 'blue' | 'gold';

interface BioLink {
  id: string;
  title: string;
  url: string;
  icon?: string;
}

const THEMES: Record<ThemeType, { name: string; class: string; bg: string }> = {
  light: { 
    name: 'Light', 
    class: 'theme-light', 
    bg: 'bg-slate-50 text-slate-900' 
  },
  dark: { 
    name: 'Dark', 
    class: 'theme-dark', 
    bg: 'bg-slate-950 text-slate-50' 
  },
  purple: { 
    name: 'Purple Gradient', 
    class: 'theme-purple', 
    bg: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-900 text-white' 
  },
  blue: { 
    name: 'Blue Neon', 
    class: 'theme-blue', 
    bg: 'bg-slate-900 text-cyan-400' 
  },
  gold: { 
    name: 'Black Gold', 
    class: 'theme-gold', 
    bg: 'bg-neutral-950 text-amber-500' 
  },
};

// --- Components ---

const Navbar = ({ currentTheme, setTheme }: { currentTheme: ThemeType, setTheme: (t: ThemeType) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-3 bg-white/10 backdrop-blur-md border-b border-white/10' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <LinkIcon className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight">AllLink<span className="text-indigo-500">.in</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Features', 'Pricing', 'Templates', 'Blog'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ThemeSelector currentTheme={currentTheme} setTheme={setTheme} />
          <button className="text-sm font-medium px-5 py-2 hover:opacity-80 transition-opacity">Login</button>
          <button className="text-sm font-bold bg-indigo-600 text-white px-6 py-2.5 rounded-full shadow-lg shadow-indigo-600/20 hover:scale-105 transition-transform active:scale-95">
            Sign Up Free
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {['Home', 'Features', 'Pricing', 'Templates', 'Blog'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">
                {item}
              </a>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Get Started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ThemeSelector = ({ currentTheme, setTheme }: { currentTheme: ThemeType, setTheme: (t: ThemeType) => void }) => {
  return (
    <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
      {(Object.keys(THEMES) as ThemeType[]).map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            currentTheme === t ? 'bg-white text-slate-900 scale-110 shadow-lg' : 'hover:bg-white/10'
          }`}
          title={THEMES[t].name}
        >
          {t === 'light' && <Sun size={14} />}
          {t === 'dark' && <Moon size={14} />}
          {t === 'purple' && <Palette size={14} />}
          {t === 'blue' && <Zap size={14} />}
          {t === 'gold' && <Star size={14} />}
        </button>
      ))}
    </div>
  );
};

const BioLinkCreatorDemo = () => {
  const [links, setLinks] = useState<BioLink[]>([
    { id: '1', title: 'My Portfolio', url: 'https://alllink.in/portfolio' },
    { id: '2', title: 'Latest YouTube Video', url: 'https://youtube.com/...' },
    { id: '3', title: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/...' },
  ]);
  const [profileName, setProfileName] = useState('Alex Rivera');
  const [profileBio, setProfileBio] = useState('Digital Creator & Designer');
  const [previewTheme, setPreviewTheme] = useState<ThemeType>('purple');

  const addLink = () => {
    const newLink = { id: Date.now().toString(), title: 'New Link', url: 'https://...' };
    setLinks([...links, newLink]);
  };

  const removeLink = (id: string) => {
    setLinks(links.filter(l => l.id !== id));
  };

  const updateLink = (id: string, field: keyof BioLink, value: string) => {
    setLinks(links.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  return (
    <section id="demo" className="py-24 px-6 bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-template-columns: 1fr 1fr gap-16 items-start">
        {/* Editor Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Try the Editor</h2>
            <p className="text-slate-400 text-lg">Customize your page in real-time. Drag to reorder, change themes, and add unlimited links.</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 backdrop-blur-sm">
            <div className="space-y-4">
              <label className="text-sm font-medium opacity-60 uppercase tracking-wider">Profile Info</label>
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center border border-white/10 cursor-pointer hover:bg-slate-700 transition-colors">
                  <ImageIcon className="opacity-40" />
                </div>
                <div className="flex-1 space-y-2">
                  <input 
                    value={profileName} 
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Name"
                  />
                  <input 
                    value={profileBio} 
                    onChange={(e) => setProfileBio(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Bio"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium opacity-60 uppercase tracking-wider">Your Links</label>
                <button onClick={addLink} className="text-xs font-bold bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/30 hover:bg-indigo-600/30 transition-colors flex items-center gap-1">
                  <Plus size={14} /> Add Link
                </button>
              </div>
              
              <Reorder.Group axis="y" values={links} onReorder={setLinks} className="space-y-3">
                {links.map((link) => (
                  <Reorder.Item 
                    key={link.id} 
                    value={link}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 group hover:border-white/20 transition-colors"
                  >
                    <div className="cursor-grab active:cursor-grabbing opacity-30 group-hover:opacity-60">
                      <GripVertical size={20} />
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <input 
                        value={link.title} 
                        onChange={(e) => updateLink(link.id, 'title', e.target.value)}
                        className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium"
                      />
                      <input 
                        value={link.url} 
                        onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                        className="bg-transparent border-none p-0 focus:ring-0 text-xs opacity-50"
                      />
                    </div>
                    <button onClick={() => removeLink(link.id)} className="opacity-0 group-hover:opacity-100 text-rose-500 hover:bg-rose-500/10 p-2 rounded-lg transition-all">
                      <Trash2 size={16} />
                    </button>
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium opacity-60 uppercase tracking-wider">Preview Theme</label>
              <div className="flex gap-3">
                {(Object.keys(THEMES) as ThemeType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setPreviewTheme(t)}
                    className={`w-10 h-10 rounded-xl border-2 transition-all ${
                      previewTheme === t ? 'border-indigo-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                    } ${THEMES[t].bg} flex items-center justify-center`}
                  >
                    {t === 'light' && <Sun size={16} />}
                    {t === 'dark' && <Moon size={16} />}
                    {t === 'purple' && <Palette size={16} />}
                    {t === 'blue' && <Zap size={16} />}
                    {t === 'gold' && <Star size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Preview Side */}
        <div className="relative flex justify-center">
          {/* Phone Frame */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-[320px] h-[640px] bg-slate-950 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl relative overflow-hidden"
          >
            {/* Dynamic Background */}
            <div className={`absolute inset-0 transition-colors duration-700 ${THEMES[previewTheme].bg}`}>
              {/* Content */}
              <div className="p-8 pt-16 flex flex-col items-center text-center h-full overflow-y-auto custom-scrollbar">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/10 mb-6 flex items-center justify-center overflow-hidden shadow-xl relative">
                  <Image 
                    src={`https://picsum.photos/seed/${profileName}/200`} 
                    alt="Avatar" 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">{profileName}</h3>
                <p className="text-sm opacity-70 mb-8">{profileBio}</p>

                <div className="w-full space-y-3">
                  {links.map((link) => (
                    <motion.a
                      layout
                      key={link.id}
                      href="#"
                      className="block w-full py-4 px-6 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl font-medium hover:bg-white/20 transition-all active:scale-95 text-sm"
                    >
                      {link.title}
                    </motion.a>
                  ))}
                </div>

                <div className="mt-auto pt-12 flex gap-4 opacity-60">
                  <Instagram size={20} />
                  <Twitter size={20} />
                  <Github size={20} />
                </div>

                <div className="mt-8 pb-4">
                  <span className="text-[10px] font-bold tracking-widest opacity-30 uppercase">Powered by AllLink.in</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute -right-12 top-1/4 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl hidden xl:block"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                <BarChart3 size={20} />
              </div>
              <div>
                <p className="text-xs opacity-60 font-medium">Total Clicks</p>
                <p className="text-xl font-bold">12,482</p>
              </div>
            </div>
            <div className="h-16 w-32 flex items-end gap-1">
              {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-indigo-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group"
  >
    <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const PricingCard = ({ plan, price, features, recommended = false }: { plan: string, price: string, features: string[], recommended?: boolean }) => (
  <div className={`p-8 rounded-[2.5rem] border transition-all ${
    recommended 
      ? 'bg-indigo-600 border-indigo-500 text-white shadow-2xl shadow-indigo-600/20 scale-105 z-10' 
      : 'bg-white/5 border-white/10 hover:border-white/20'
  }`}>
    <p className={`text-sm font-bold uppercase tracking-widest mb-2 ${recommended ? 'text-indigo-200' : 'opacity-60'}`}>{plan}</p>
    <div className="flex items-baseline gap-1 mb-8">
      <span className="text-4xl font-bold">{price}</span>
      <span className={`text-sm ${recommended ? 'text-indigo-200' : 'opacity-60'}`}>/month</span>
    </div>
    <ul className="space-y-4 mb-10">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-sm">
          <CheckCircle2 size={18} className={recommended ? 'text-indigo-200' : 'text-indigo-500'} />
          <span className={recommended ? 'text-white' : 'opacity-80'}>{f}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
      recommended 
        ? 'bg-white text-indigo-600 hover:bg-indigo-50' 
        : 'bg-white/10 hover:bg-white/20'
    }`}>
      Choose {plan}
    </button>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:opacity-80 transition-opacity"
      >
        <span className="text-lg font-medium">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main Page ---

export default function LandingPage() {
  const [theme, setTheme] = useState<ThemeType>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 18) {
        setTheme('light');
      } else {
        setTheme('dark');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`min-h-screen transition-colors duration-700 font-sans ${THEMES[theme].bg}`}>
      <Navbar currentTheme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <header id="home" className="relative pt-40 pb-24 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">Trusted by 50,000+ Creators</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.1]"
          >
            Create Your Smart <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400">
              Bio Link Page
            </span> in Seconds
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl opacity-60 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The only link you&apos;ll ever need. Connect your audience to all your content, social profiles, and products with a single premium page.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-600/40 hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2">
              Get Started Free <ArrowRight size={20} />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
              View Demo
            </button>
          </motion.div>

          {/* Hero Image / Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-24 relative aspect-video w-full max-w-4xl mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
            <Image 
              src="https://picsum.photos/seed/dashboard/1200/600?blur=2" 
              alt="Dashboard Preview" 
              fill
              className="rounded-3xl border border-white/10 shadow-2xl opacity-40 grayscale hover:grayscale-0 transition-all duration-700 object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Everything you need to grow</h2>
            <p className="text-xl opacity-60 max-w-2xl mx-auto">Powerful features designed to help you connect with your audience and track your growth effortlessly.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Layout} 
              title="Custom Bio Pages" 
              desc="Create stunning, high-converting bio pages that reflect your unique brand identity with our intuitive builder." 
            />
            <FeatureCard 
              icon={LinkIcon} 
              title="Unlimited Links" 
              desc="Add as many links as you want. Organize them with headers, icons, and custom button styles." 
            />
            <FeatureCard 
              icon={BarChart3} 
              title="Advanced Analytics" 
              desc="Track clicks, views, and audience demographics to understand what content resonates most." 
            />
            <FeatureCard 
              icon={Smartphone} 
              title="Mobile Optimized" 
              desc="Your page will look perfect on every device, from the latest smartphones to desktop browsers." 
            />
            <FeatureCard 
              icon={Palette} 
              title="Premium Themes" 
              desc="Choose from dozens of professionally designed themes or create your own with custom colors and fonts." 
            />
            <FeatureCard 
              icon={Zap} 
              title="Instant Updates" 
              desc="Changes to your page are live instantly. No waiting, no caching issues, just real-time updates." 
            />
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <BioLinkCreatorDemo />

      {/* Templates Section */}
      <section id="templates" className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Start with a template</h2>
              <p className="text-xl opacity-60">Choose from our library of professionally designed templates for creators, businesses, and influencers.</p>
            </div>
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all">
              View All Templates
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Creator Pro', img: 'https://picsum.photos/seed/t1/400/600', tag: 'Popular' },
              { name: 'Minimalist', img: 'https://picsum.photos/seed/t2/400/600', tag: 'Clean' },
              { name: 'Neon Nights', img: 'https://picsum.photos/seed/t3/400/600', tag: 'Bold' },
              { name: 'Business Elite', img: 'https://picsum.photos/seed/t4/400/600', tag: 'Sleek' },
            ].map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden border border-white/10 aspect-[3/4]"
              >
                <Image 
                  src={t.img} 
                  alt={t.name} 
                  fill
                  className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-indigo-600 px-2 py-1 rounded mb-2 inline-block">{t.tag}</span>
                  <h3 className="text-xl font-bold">{t.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Simple, transparent pricing</h2>
            <p className="text-xl opacity-60 max-w-2xl mx-auto">Start for free and upgrade as you grow. No hidden fees, cancel anytime.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard 
              plan="Free" 
              price="$0" 
              features={['Unlimited Links', 'Basic Analytics', 'Standard Themes', 'AllLink.in Branding']} 
            />
            <PricingCard 
              plan="Pro" 
              price="$9" 
              recommended 
              features={['Everything in Free', 'Advanced Analytics', 'Custom Branding', 'Premium Themes', 'Priority Support']} 
            />
            <PricingCard 
              plan="Business" 
              price="$29" 
              features={['Everything in Pro', 'Multiple Pages', 'Team Collaboration', 'API Access', 'Dedicated Manager']} 
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-indigo-600/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'YouTuber', text: 'AllLink has completely changed how I manage my social traffic. It&apos;s so easy to use and looks amazing.' },
              { name: 'Marcus Chen', role: 'Designer', text: 'The glassmorphism UI is just stunning. I&apos;ve tried every bio link tool out there, and this is by far the best.' },
              { name: 'Elena Rodriguez', role: 'Influencer', text: 'I love the automatic theme switching! It keeps my page feeling fresh and modern for my followers.' },
            ].map((t, i) => (
              <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-3xl">
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg mb-8 opacity-80 leading-relaxed italic">&quot;{t.text}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden relative">
                    <Image 
                      src={`https://i.pravatar.cc/150?u=${t.name}`} 
                      alt={t.name} 
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm opacity-60">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-2">
            <FAQItem 
              question="Is AllLink.in really free?" 
              answer="Yes! Our Free plan includes unlimited links and standard themes. You only pay if you want advanced features like custom branding and deep analytics." 
            />
            <FAQItem 
              question="Can I use my own domain?" 
              answer="Absolutely. Pro and Business users can connect their own custom domains to their bio link pages." 
            />
            <FAQItem 
              question="How do I track my clicks?" 
              answer="Every link you add is automatically tracked. You can view detailed analytics in your dashboard, including click-through rates and geographic data." 
            />
            <FAQItem 
              question="Can I change my theme later?" 
              answer="Yes, you can change your theme at any time. Your content will automatically adapt to the new design." 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-600/20">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white blur-[100px] rounded-full" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Ready to level up your <br /> online presence?</h2>
          <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">Join 50,000+ creators who are already using AllLink.in to grow their audience.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition-all active:scale-95">
              Get Started for Free
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-indigo-500/20 border border-white/20 text-white rounded-2xl font-bold text-lg hover:bg-indigo-500/30 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <LinkIcon className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">AllLink<span className="text-indigo-500">.in</span></span>
            </div>
            <p className="text-slate-400 max-w-xs mb-8 leading-relaxed">
              The ultimate bio link tool for modern creators and professionals. One link, infinite possibilities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"><Github size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium opacity-40 uppercase tracking-widest">
          <p>© 2026 AllLink.in. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Status</a>
            <a href="#">Security</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .font-display { font-family: var(--font-display), sans-serif; }
        .font-sans { font-family: var(--font-sans), sans-serif; }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        
        .theme-light { --bg: #f8fafc; --text: #0f172a; }
        .theme-dark { --bg: #020617; --text: #f8fafc; }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
