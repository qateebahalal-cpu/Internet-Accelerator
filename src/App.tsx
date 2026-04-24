/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Zap, 
  Shield, 
  Activity, 
  Cpu, 
  Globe, 
  Lock, 
  AlertTriangle, 
  ShieldAlert,
  History,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Ban,
  ChevronRight,
  RefreshCw,
  Search,
  Settings,
  Bell,
  Terminal,
  Cpu as AiIcon,
  Gamepad,
  PlayCircle,
  Wifi,
  Network,
  Server
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { engine } from './lib/engine';
import { aiEngine } from './lib/ai-engine';
import { NetworkMetrics, OptimizationMetadata, AIInsight, SecurityStatus, SecurityScan } from './types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const METRIC_HISTORY_LIMIT = 20;

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  const [metrics, setMetrics] = useState<NetworkMetrics>(engine.getLiveMetrics());
  const [metadata, setMetadata] = useState<OptimizationMetadata>(engine.getMetadata());
  const [history, setHistory] = useState<any[]>([]);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ai' | 'security' | 'network' | 'settings' | 'booster' | 'connections'>('dashboard');
  const [isBoosting, setIsBoosting] = useState(false);
  const [boostLevel, setBoostLevel] = useState(0);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Handle window resize for dynamic layouts
  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowSize.width < 1024;

  const t = {
    en: {
      dashboard: "Dashboard",
      accelerator: "Accelerator",
      aiPredictor: "AI Predictor",
      security: "Security",
      analytics: "Analytics",
      settings: "Settings",
      kernelStatus: "Kernel Status",
      operational: "OPERATIONAL",
      uptime: "Uptime",
      threatsBlocked: "Threats Blocked",
      nodesActive: "Nodes Active",
      realtimeTraffic: "Real-time Traffic Density",
      optimizationMeta: "Optimization Meta-data",
      packetAnalysis: "Packet Analysis",
      redundancy: "Redundancy Index",
      nodeBalance: "Node Balance",
      aiInsights: "AI Neural Insights",
      predictiveSensitivity: "Predictive Sensitivity",
      runScan: "RUN DEEP SCAN",
      ultraAccelerator: "ULTRA ACCELERATOR",
      smartBoost: "INITIALIZE SMART BOOST",
      deactivateBoost: "DEACTIVATE HYPER-SPEED",
      neuralEngineLoad: "Neural Engine Load",
      smartModules: "Smart Modules",
      packetJitter: "Packet Jitter Mitigation",
      edgeNode: "Edge Node Prioritization",
      encryptedProxy: "Encrypted Proxy Tunneling",
      dynamicQueue: "Dynamic Queue Rescheduling",
      securityScanHistory: "Security Scan History",
      timestamp: "Timestamp",
      status: "Status",
      detectedThreats: "Detected Threats",
      details: "Details",
      passed: "Passed",
      warning: "Warning",
      alert: "Alert",
      networkPresets: "Network Protocol Presets",
      dnsResolver: "Primary DNS Resolver",
      mtu: "Maximum Transmission Unit (MTU)",
      tcpScaling: "TCP Window Scaling",
      ipv6Tunneling: "IPv6 Tunneling",
      encryption: "Privacy & Encryption",
      algorithm: "Encryption Algorithm",
      trafficObfuscation: "Traffic Obfuscation",
      maskEngine: "Mask engine fingerprints from ISPs",
      neuralParams: "Neural Engine Parameters",
      deepLearning: "Deep Learning Mode",
      realtimeAnalysis: "Real-time Analysis",
      batchProcessing: "Batch Processing",
      multiNodeSync: "Multi-node Sync",
      edgeCaching: "Edge Caching Alpha",
      factoryReset: "Factory Reset AI Weights",
      boostDesc: "Leverage neural-link packet priority to eliminate latency and maximize local node throughput.",
      scanDesc: "Our neural engine is inspecting all active packets and node connections.",
      defenseSystem: "Threat Defense System",
      noThreats: "No active breach attempts detected",
      safeScore: "Safe Score",
      scanning: "Scanning Environment...",
      hardeningActive: "System Hardening Active",
      overview: "Overview",
      configuration: "Configuration",
      notifications: "Notifications",
      aiBooster: "AI Accelerator",
      connectionCenter: "Connection Center",
      interfaceDetails: "Interface Details",
      activeNode: "Active Node",
      signalStrength: "Signal Strength",
      externalIp: "External IP",
      localIp: "Local Gateway",
      dnsStatus: "DNS Integrity",
      connectedDevices: "Connected Nodes & Devices",
      interfaceName: "Interface Name",
      macAddress: "Hardware (MAC) Address",
      protocol: "Protocol Support",
      pingTool: "Neural Ping Utility",
      pingPlaceholder: "Enter node IP or domain (e.g. 8.8.8.8)",
      pingButton: "INITIALIZE PING",
      pinging: "SIGNAL EMITTED...",
      pingResult: "Last RTT",
      ms: "ms",
      packetLoss: "Loss"
    },
    ar: {
      dashboard: "لوحة التحكم",
      accelerator: "المسرّع",
      aiPredictor: "متنبئ الذكاء",
      security: "الأمان",
      analytics: "التحليلات",
      settings: "الإعدادات",
      kernelStatus: "حالة النواة",
      operational: "قيد التشغيل",
      uptime: "مدة العمل",
      threatsBlocked: "التهديدات المحجوبة",
      nodesActive: "العقد النشطة",
      realtimeTraffic: "كثافة حركة المرور الحية",
      optimizationMeta: "بيانات التحسين الوصفية",
      packetAnalysis: "تحليل الحزم",
      redundancy: "مؤشر التكرار",
      nodeBalance: "توازن العقد",
      aiInsights: "رؤى العصبية الذكية",
      predictiveSensitivity: "حساسية التنبؤ",
      runScan: "بدء الفحص العميق",
      ultraAccelerator: "المسرّع الفائق",
      smartBoost: "تفعيل التعزيز الذكي",
      deactivateBoost: "إلغاء تنشيط السرعة الفائقة",
      neuralEngineLoad: "تحميل المحرك العصبي",
      smartModules: "الوحدات الذكية",
      packetJitter: "تخفيف تقلب الحزم",
      edgeNode: "تحديد أولويات عقد الحافة",
      encryptedProxy: "نفق بروكسي مشفر",
      dynamicQueue: "إعادة جدولة الطابور الديناميكي",
      securityScanHistory: "سجل فحوصات الأمان",
      timestamp: "الطابع الزمني",
      status: "الحالة",
      detectedThreats: "التهديدات المكتشفة",
      details: "التفاصيل",
      passed: "اجتاز",
      warning: "تحذير",
      alert: "تنبيه",
      networkPresets: "قوالب بروتول الشبكة",
      dnsResolver: "محلل DNS الأساسي",
      mtu: "وحدة الإرسال القصوى (MTU)",
      tcpScaling: "تحجيم نافذة TCP",
      ipv6Tunneling: "نفق IPv6",
      encryption: "الخصوصية والتشفير",
      algorithm: "خوارزمية التشفير",
      trafficObfuscation: "تشويش حركة المرور",
      maskEngine: "إخفاء بصمات المحرك من مزودي الخدمة",
      neuralParams: "معلمات المحرك العصبي",
      deepLearning: "وضع التعلم العميق",
      realtimeAnalysis: "التحليل في الوقت الحقيقي",
      batchProcessing: "المعالجة المجمعة",
      multiNodeSync: "مزامنة العقد المتعددة",
      edgeCaching: "تخزين الحافة مؤقتاً",
      factoryReset: "إعادة ضبط أوزان الذكاء",
      boostDesc: "استفد من أولوية حزم الارتباط العصبي للقضاء على التأخير وزيادة إنتاجية العقدة المحلية.",
      scanDesc: "يقوم محركنا العصبي بفحص جميع الحزم النشطة واتصالات العقد.",
      defenseSystem: "نظام الدفاع عن التهديدات",
      noThreats: "لم يتم اكتشاف محاولات اختراق نشطة",
      safeScore: "درجة الأمان",
      scanning: "جارٍ فحص البيئة...",
      hardeningActive: "نظام تحصين النظام نشط",
      overview: "نظرة عامة",
      configuration: "التكوين",
      notifications: "الإشعارات",
      aiBooster: "مسرّع الذكاء الاصطناعي",
      connectionCenter: "مركز الاتصالات",
      interfaceDetails: "تفاصيل الواجهة",
      activeNode: "العقدة النشطة",
      signalStrength: "قوة الإشارة",
      externalIp: "عنوان الـ IP الخارجي",
      localIp: "البوابة المحلية",
      dnsStatus: "نزاهة الـ DNS",
      connectedDevices: "العقد والأجهزة المتصلة",
      interfaceName: "اسم الواجهة",
      macAddress: "عنوان الماك (MAC)",
      protocol: "دعم البروتوكول",
      pingTool: "أداة الـ Ping العصبية",
      pingPlaceholder: "أدخل عنوان الـ IP أو النطاق (مثلاً 8.8.8.8)",
      pingButton: "بدء الاختبار",
      pinging: "جارٍ إرسال الإشارة...",
      pingResult: "آخر زمن استجابة",
      ms: "ملي ثانية",
      packetLoss: "فقدان الحزم"
    }
  };

  const current = t[lang];
  const [scans, setScans] = useState<SecurityScan[]>([
    {
      id: '1',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      status: 'passed',
      threats: [],
      filesScanned: 1240,
      duration: 4.2
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
      status: 'warning',
      threats: ['Potential PII leak in node 4'],
      filesScanned: 840,
      duration: 3.1
    }
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [pingAddr, setPingAddr] = useState('');
  const [isPinging, setIsPinging] = useState(false);
  const [lastPing, setLastPing] = useState<{ rtt: number, loss: number } | null>(null);
  const [logs, setLogs] = useState<string[]>([
    "Kernel: UltraSpeed Core initialized successfully.",
    "DHCP: Negotiated lease for node 192.168.1.1.",
    "AI: Loading predictive model layer 2."
  ]);

  const handlePing = () => {
    if (!pingAddr) return;
    setIsPinging(true);
    setLogs(prev => [`Network: Emitting ICMP echo request to ${pingAddr}...`, ...prev].slice(0, 10));
    
    setTimeout(() => {
      const rtt = Math.floor(Math.random() * 50) + 10;
      const loss = Math.random() > 0.95 ? 100 : 0;
      setLastPing({ rtt, loss });
      setIsPinging(false);
      setLogs(prev => [
        `Network: Response from ${pingAddr}: bytes=32 time=${rtt}ms TTL=54`,
        ...prev
      ].slice(0, 10));
    }, 1500);
  };

  // Update logs occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const msgs = [
          "Optim: Packet aggregation verified.",
          "Security: Quantum handshake complete.",
          "Network: DNS resolver 1.1.1.1 ping: 4ms",
          "AI: Pattern recognized in outbound traffic."
        ];
        setLogs(prev => [msgs[Math.floor(Math.random() * msgs.length)], ...prev].slice(0, 10));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const runSecurityScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const newScan: SecurityScan = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        status: Math.random() > 0.8 ? 'warning' : 'passed',
        threats: Math.random() > 0.8 ? ['Suspicious outbound handshake detected'] : [],
        filesScanned: Math.floor(Math.random() * 2000) + 1000,
        duration: Math.round(Math.random() * 5 * 10) / 10
      };
      setScans(prev => [newScan, ...prev]);
      setIsScanning(false);
    }, 2000);
  };

  const securityStatus: SecurityStatus = useMemo(() => ({
    activeThreats: 0,
    firewallStatus: 'nominal',
    encryptionLevel: 'Quantum',
    lastScan: new Date().toLocaleTimeString()
  }), []);

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const newMetrics = engine.getLiveMetrics();
      const newMeta = engine.getMetadata();
      setMetrics(newMetrics);
      setMetadata(newMeta);
      
      setHistory(prev => {
        const next = [...prev, { 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 
          bw: Math.round(newMetrics.bandwidth), 
          lat: Math.round(newMetrics.latency) 
        }];
        if (next.length > METRIC_HISTORY_LIMIT) return next.slice(1);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const runAiAnalysis = async () => {
    setIsAiLoading(true);
    const insight = await aiEngine.analyzeNetwork(metrics);
    setAiInsight(insight);
    setIsAiLoading(false);
  };

  const handleModeChange = (mode: OptimizationMetadata['mode']) => {
    engine.setMode(mode);
    setMetadata(engine.getMetadata());
  };

  return (
    <div className={cn("min-h-screen flex text-cyber-text overflow-hidden transition-all duration-300", lang === 'ar' ? "font-arabic" : "font-sans")} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="scanline" />
      
      {/* Navigation (Responsive Rail / Dock) */}
      <nav className={cn(
        "z-50 transition-all duration-500",
        isMobile 
          ? "fixed bottom-4 left-4 right-4 h-16 bg-cyber-card/90 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-around px-4 shadow-2xl" 
          : "w-20 lg:w-64 bg-cyber-card/50 backdrop-blur-xl border-r border-white/5 flex flex-col p-6"
      )}>
        <div className={cn("items-center gap-3 mb-10 px-2", isMobile ? "hidden" : "flex")}>
          <div className="w-10 h-10 rounded-xl bg-cyber-accent flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.4)]">
            <Zap className="text-cyber-bg fill-current" size={24} />
          </div>
          <div className="hidden lg:block">
            <h1 className="font-display font-bold text-lg tracking-tight leading-none uppercase">{lang === 'ar' ? 'المركز العصبي' : 'CORTEX'}</h1>
            <span className="text-[10px] text-cyber-accent font-mono uppercase tracking-widest">{lang === 'ar' ? 'الإصدار الرابع' : 'Neural Node v4'}</span>
          </div>
        </div>

        <div className={cn("px-2 mb-6 hidden lg:block", isMobile && "hidden")}>
          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold flex items-center justify-between hover:bg-white/10 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Globe size={14} className="text-cyber-accent" />
              {lang === 'en' ? 'English' : 'العربية'}
            </span>
            <RefreshCw size={12} className="text-cyber-muted" />
          </button>
        </div>

        <div className={cn(
          "flex-1",
          isMobile ? "flex w-full items-center justify-around" : "space-y-2"
        )}>
          <NavItem icon={<Globe size={20} />} label={current.dashboard} active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} lang={lang} isMobile={isMobile} />
          <NavItem icon={<Network size={20} />} label={current.connectionCenter} active={activeTab === 'connections'} onClick={() => setActiveTab('connections')} lang={lang} isMobile={isMobile} />
          <NavItem icon={<Zap size={20} />} label={current.accelerator} active={activeTab === 'booster'} onClick={() => setActiveTab('booster')} lang={lang} isMobile={isMobile} />
          <NavItem icon={<AiIcon size={20} />} label={current.aiPredictor} active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} lang={lang} isMobile={isMobile} />
          <NavItem icon={<Shield size={20} />} label={current.security} active={activeTab === 'security'} onClick={() => setActiveTab('security')} lang={lang} isMobile={isMobile} />
          <NavItem icon={<Settings size={20} />} label={current.settings} active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} lang={lang} isMobile={isMobile} />
        </div>

        {!isMobile && (
          <div className="pt-6 border-t border-white/5 space-y-4">
            <div className="hidden lg:block bg-white/5 p-4 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest">{current.kernelStatus}</span>
                <div className="w-2 h-2 rounded-full bg-cyber-success shadow-[0_0_10px_#10b981]" />
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-cyber-accent" 
                  animate={{ width: `${metadata.efficiency}%` }} 
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-cyber-muted">{lang === 'ar' ? 'الكفاءة' : 'Efficiency'}</span>
                <span className="text-[10px] font-mono text-cyber-accent">{metadata.efficiency}%</span>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_50%_-20%,_#14141a_0%,_#0a0a0c_100%)] p-4 lg:p-8 relative">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{current.overview}</h2>
            <p className="text-cyber-muted text-sm flex items-center gap-2 mt-1">
              <Wifi size={14} className="text-cyber-success" />
              {lang === 'ar' ? 'متصل: عقدة سنغافورة SG-881' : 'Connected: Singapore SG-881 Node'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-cyber-card border border-white/5 rounded-full px-4 py-2">
              <Search size={16} className="text-cyber-muted" />
              <input type="text" placeholder={lang === 'ar' ? 'البحث في العقد العالمية...' : 'Global node search...'} className="bg-transparent border-none focus:ring-0 text-sm py-0 w-32 xl:w-48 placeholder:text-cyber-muted" />
            </div>
            <button className="p-2.5 rounded-full bg-cyber-card border border-white/5 hover:border-cyber-accent/50 transition-colors relative">
              <Bell size={20} />
              <div className="absolute top-[-2px] right-[-2px] w-2 h-2 bg-cyber-critical rounded-full border-2 border-cyber-bg" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyber-accent to-blue-600 p-[1px]">
              <div className="w-full h-full rounded-full bg-cyber-bg p-1 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${process.env.USER_EMAIL}`} alt="Avatar" className="w-full h-full" />
              </div>
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Stats Grid */}
            <MetricCard 
              label={lang === 'ar' ? 'السرعة الحقيقية' : 'Real-time Speed'} 
              value={`${Math.round(metrics.bandwidth)}`} 
              unit={lang === 'ar' ? 'م.بت/ث' : 'Mbps'} 
              trend="+12%" 
              icon={<Zap className="text-cyber-accent" />}
              chart={history.map(h => h.bw)}
            />
            <MetricCard 
              label={lang === 'ar' ? 'زمن الاستجابة' : 'Latency (Ping)'} 
              value={`${Math.round(metrics.latency)}`} 
              unit={lang === 'ar' ? 'ملي ثانية' : 'ms'} 
              trend="-4ms" 
              icon={<Globe className="text-cyber-success" />}
            />
            <MetricCard 
              label={lang === 'ar' ? 'سلامة الحزم' : 'Packet Integrity'} 
              value={`${(100 - metrics.packetLoss * 100).toFixed(2)}`} 
              unit="%" 
              trend={lang === 'ar' ? 'مستقر' : 'stable'} 
              icon={<Activity className="text-cyber-accent" />}
            />
            <MetricCard 
              label={lang === 'ar' ? 'تحميل المحرك' : 'Engine Load'} 
              value={`${metadata.efficiency}`} 
              unit="%" 
              trend="+2.4%" 
              icon={<Cpu className="text-white/50" />}
            />

            {/* Performance Chart */}
            <div className="lg:col-span-3 cyber-panel p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    <Activity size={18} className="text-cyber-accent" />
                    {lang === 'ar' ? 'تحليل نبض الشبكة' : 'Network Pulse Analysis'}
                  </h3>
                  <p className="text-xs text-cyber-muted mt-1">{lang === 'ar' ? 'استخدام النطاق الترددي الكامل خلال 24 ساعة' : 'Full bandwidth utilization across 24h period'}</p>
                </div>
                <div className="flex gap-2">
                  <ChartToggle label="1H" active />
                  <ChartToggle label="6H" />
                  <ChartToggle label="24H" />
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={history}>
                    <defs>
                      <linearGradient id="colorBw" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis stroke="#80808a" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#14141a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#00f2ff' }}
                    />
                    <Area type="monotone" dataKey="bw" stroke="#00f2ff" strokeWidth={2} fillOpacity={1} fill="url(#colorBw)" animationDuration={500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Mode Control Panel */}
            <div className="cyber-panel p-6 flex flex-col">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Settings size={18} className="text-cyber-accent" />
                {lang === 'ar' ? 'وضع التحسين' : 'Optimization Mode'}
              </h3>
              <div className="space-y-3 flex-1">
                <ModeButton 
                  active={metadata.mode === 'Ultra'} 
                  onClick={() => handleModeChange('Ultra')}
                  icon={<Zap size={18} />}
                  label={lang === 'ar' ? 'وضع السرعة القصوى' : 'Ultra Mode'}
                  desc={lang === 'ar' ? 'أقصى أداء ممكن' : 'Maximum throttle'}
                  lang={lang}
                />
                <ModeButton 
                  active={metadata.mode === 'Gaming'} 
                  onClick={() => handleModeChange('Gaming')}
                  icon={<Gamepad size={18} />}
                  label={lang === 'ar' ? 'الألعاب الاحترافي' : 'Gaming Pro'}
                  desc={lang === 'ar' ? 'إعطاء الأولوية لزمن الاستجابة' : 'Prioritize latency'}
                  lang={lang}
                />
                <ModeButton 
                  active={metadata.mode === 'Streaming'} 
                  onClick={() => handleModeChange('Streaming')}
                  icon={<PlayCircle size={18} />}
                  label={lang === 'ar' ? 'البث المباشر' : 'Streaming'}
                  desc={lang === 'ar' ? 'تخفيف التخزين المؤقت' : 'Buffer mitigation'}
                  lang={lang}
                />
                <ModeButton 
                  active={metadata.mode === 'AI'} 
                  onClick={() => handleModeChange('AI')}
                  icon={<AiIcon size={18} />}
                  label={lang === 'ar' ? 'التنبؤ بالذكاء الاصطناعي' : 'AI Predictive'}
                  desc={lang === 'ar' ? 'تعديل ديناميكي مستمر' : 'Dynamic adjusting'}
                  lang={lang}
                />
              </div>
              <button 
                onClick={runAiAnalysis}
                className="mt-6 w-full py-3 bg-cyber-accent hover:bg-cyber-accent/90 text-cyber-bg font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,242,255,0.2)]"
              >
                {isAiLoading ? <RefreshCw className="animate-spin" size={18} /> : <AiIcon size={18} />}
                {lang === 'ar' ? 'بدء تحسين الذكاء الاصطناعي' : 'Run AI Optimization'}
              </button>
            </div>

            {/* Bottom Row */}
            <div className="lg:col-span-2 cyber-panel p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Terminal size={18} className="text-cyber-success" />
                {lang === 'ar' ? 'سجلات النواة المباشرة' : 'Live Kernel Logs'}
              </h3>
              <div className="font-mono text-xs space-y-1 h-32 overflow-hidden mask-fade-bottom">
                {logs.map((log, i) => (
                  <LogLine key={i} type={(log.startsWith('Security') ? 'warning' : 'info') as any} msg={log} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 cyber-panel p-6 bg-gradient-to-br from-cyber-card to-cyber-bg border-cyber-accent/20">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-cyber-accent mb-1 flex items-center gap-2">
                    <AiIcon size={18} />
                    AI Neural Insights
                  </h3>
                  <AnimatePresence mode="wait">
                    {aiInsight ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3 mt-4"
                      >
                        <p className="text-sm leading-relaxed text-cyber-text/80">{aiInsight.prediction}</p>
                        <div className="p-3 bg-cyber-success/10 border border-cyber-success/20 rounded-lg">
                          <p className="text-[10px] uppercase font-bold text-cyber-success tracking-wider">{lang === 'ar' ? 'الإجراء الموصى به' : 'Recommended Action'}</p>
                          <p className="text-xs mt-1">{aiInsight.recommendedAction}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-cyber-success" style={{ width: `${aiInsight.confidence * 100}%` }} />
                          </div>
                          <span className="text-[10px] font-mono text-cyber-success">{Math.round(aiInsight.confidence * 100)}% {lang === 'ar' ? 'ثقة' : 'Conf.'}</span>
                        </div>
                      </motion.div>
                    ) : (
                      <p className="text-sm text-cyber-muted mt-4">{lang === 'ar' ? 'قم بتشغيل محسن الذكاء الاصطناعي لتوليد رؤى تنبؤية عميقة للحزم لعقدتك الحالية.' : 'Run the AI Optimizer to generate deep-packet predictive insights for your current node.'}</p>
                    )}
                  </AnimatePresence>
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-cyber-accent/20 flex items-center justify-center animate-spin-slow">
                  <RefreshCw className="text-cyber-accent/30" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Booster Tab */}
        {activeTab === 'booster' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div className="cyber-panel p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div 
                  className="h-full bg-cyber-accent"
                  animate={{ width: isBoosting ? `${boostLevel}%` : '0%' }}
                />
              </div>
              
              <div className="w-64 h-64 relative mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-white/5 border-dashed animate-spin-slow" />
                <motion.div 
                  className="absolute inset-4 rounded-full border-2 border-cyber-accent/20 flex items-center justify-center"
                  animate={{ scale: isBoosting ? [1, 1.05, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Zap size={80} className={cn(isBoosting ? "text-cyber-accent drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]" : "text-cyber-muted opacity-20")} />
                </motion.div>
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="128" cy="128" r="120" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/5" />
                  <motion.circle 
                    cx="128" cy="128" r="120" fill="none" stroke="currentColor" strokeWidth="8" 
                    className="text-cyber-accent" 
                    strokeDasharray="753.6" 
                    initial={{ strokeDashoffset: 753.6 }}
                    animate={{ strokeDashoffset: 753.6 - (753.6 * boostLevel) / 100 }}
                  />
                </svg>
              </div>

              <h3 className="text-3xl font-black italic tracking-tighter mb-1">{current.ultraAccelerator}</h3>
              <p className="text-cyber-accent text-xs font-bold mb-4 tracking-widest uppercase">{current.aiBooster}</p>
              <p className="text-cyber-muted text-sm max-w-xs mb-8">
                {current.boostDesc}
              </p>

              <button 
                onClick={() => {
                  setIsBoosting(!isBoosting);
                  if (!isBoosting) {
                    let val = 0;
                    const interval = setInterval(() => {
                      val += Math.random() * 5;
                      if (val >= 100) {
                        setBoostLevel(100);
                        clearInterval(interval);
                      } else {
                        setBoostLevel(val);
                      }
                    }, 100);
                  } else {
                    setBoostLevel(0);
                  }
                }}
                className={cn(
                  "w-full py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-3",
                  isBoosting ? "bg-cyber-critical text-white shadow-[0_0_30px_rgba(255,62,62,0.3)]" : "bg-cyber-accent text-cyber-bg shadow-[0_0_30px_rgba(0,242,255,0.3)]"
                )}
              >
                {isBoosting ? <RefreshCw className="animate-spin" /> : <Zap />}
                {isBoosting ? current.deactivateBoost : current.smartBoost}
              </button>
            </div>

            <div className="space-y-6">
              <div className="cyber-panel p-6">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <AiIcon size={18} className="text-cyber-accent" />
                  {current.smartModules}
                </h4>
                <div className="space-y-4">
                  <ModuleToggle icon={<Wifi size={14} />} label={current.packetJitter} active />
                  <ModuleToggle icon={<Globe size={14} />} label={current.edgeNode} active={isBoosting} />
                  <ModuleToggle icon={<Lock size={14} />} label={current.encryptedProxy} />
                  <ModuleToggle icon={<Activity size={14} />} label={current.dynamicQueue} active={isBoosting} />
                </div>
              </div>

              <div className="cyber-panel p-6 bg-cyber-accent/5 border-cyber-accent/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-cyber-accent">{current.neuralEngineLoad}</span>
                  <span className="text-xs font-mono">{isBoosting ? '42%' : '8%'}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyber-accent"
                    animate={{ width: isBoosting ? '42%' : '8%' }}
                  />
                </div>
                <p className="text-[10px] text-cyber-muted mt-4 italic">
                  * {lang === 'ar' ? 'تستخدم التسريع الذكي خوارزميات تنبؤية لتوقع ازدحام العقد قبل حدوثه.' : 'Smart Acceleration uses predictive algorithms to anticipate node congestion before it happens.'}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Security Tab */}
        {activeTab === 'connections' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Interface Card */}
              <div className="cyber-panel p-6 lg:col-span-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyber-accent/10 flex items-center justify-center border border-cyber-accent/20">
                    <Wifi className="text-cyber-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{current.interfaceDetails}</h3>
                    <p className="text-xs text-cyber-muted">Active Hardware Layer Status</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label={current.interfaceName} value="wlan0 (802.11ax)" />
                  <DetailItem label={current.macAddress} value="48:D7:05:E1:92:B4" />
                  <DetailItem label={current.protocol} value="IPv4/IPv6 Dual Stack" />
                  <DetailItem label={current.dnsStatus} value="SECURE (DoH)" />
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.signalStrength}</span>
                      <span className="text-xs font-mono text-cyber-success">-42 dBm (Excellent)</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden flex gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={cn("h-full flex-1 rounded-full", i <= 4 ? "bg-cyber-success" : "bg-white/10")} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-cyber-accent/10 flex items-center justify-center">
                      <Globe size={18} className="text-cyber-accent" />
                    </div>
                    <div>
                      <div className="text-[10px] text-cyber-muted uppercase font-bold">{current.externalIp}</div>
                      <div className="text-sm font-mono tracking-tight">184.22.102.45</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Mini Cards */}
              <div className="space-y-6">
                <div className="cyber-panel p-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyber-success/20 flex items-center justify-center border border-cyber-success/30">
                    <CheckCircle2 className="text-cyber-success" size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-cyber-muted">Active Node</div>
                    <div className="text-lg font-bold">SG-EDGE-04</div>
                  </div>
                </div>
                <div className="cyber-panel p-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyber-accent/20 flex items-center justify-center border border-cyber-accent/30">
                    <Server className="text-cyber-accent" size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-cyber-muted">{current.localIp}</div>
                    <div className="text-lg font-bold">192.168.1.1</div>
                  </div>
                </div>
                <div className="cyber-panel p-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyber-warning/20 flex items-center justify-center border border-cyber-warning/30">
                    <ShieldAlert className="text-cyber-warning" size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-cyber-muted">Encryption</div>
                    <div className="text-lg font-bold">WPA3-SAE</div>
                  </div>
                </div>

                {/* Ping Tool */}
                <div className="cyber-panel p-6 border-cyber-accent/20">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-cyber-accent mb-4">{current.pingTool}</h4>
                  <div className="space-y-4">
                    <div className="relative">
                      <input 
                        type="text" 
                        value={pingAddr}
                        onChange={(e) => setPingAddr(e.target.value)}
                        placeholder={current.pingPlaceholder}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-cyber-accent/50 outline-none transition-all pr-10"
                      />
                      <button 
                        onClick={handlePing}
                        disabled={isPinging || !pingAddr}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-cyber-accent text-cyber-bg rounded-md hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
                      >
                        {isPinging ? <RefreshCw size={14} className="animate-spin" /> : <ChevronRight size={14} className={cn(lang === 'ar' && "rotate-180")} />}
                      </button>
                    </div>
                    {lastPing && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white/5 rounded-lg p-2 border border-white/5 text-center">
                          <div className="text-[10px] text-cyber-muted uppercase font-bold">{current.pingResult}</div>
                          <div className="text-sm font-mono text-cyber-accent">{lastPing.rtt} {current.ms}</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2 border border-white/5 text-center">
                          <div className="text-[10px] text-cyber-muted uppercase font-bold">{current.packetLoss}</div>
                          <div className="text-sm font-mono text-cyber-critical">{lastPing.loss}%</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Connected Devices Table */}
            <div className="cyber-panel p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Cpu className="text-cyber-accent" size={24} />
                  <h3 className="text-xl font-display font-bold uppercase tracking-tight">{current.connectedDevices}</h3>
                </div>
                <div className="text-xs font-mono text-cyber-muted uppercase tracking-widest bg-white/5 px-2 py-1 rounded border border-white/5">
                  {lang === 'ar' ? 'العقد النشطة' : 'Active Nodes'}: 4
                </div>
              </div>

              <div className="overflow-x-auto scrollbar-hide">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="py-4 text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] font-display">{lang === 'ar' ? 'الجهاز / العقدة' : 'Device / Node'}</th>
                      <th className="py-4 text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] font-display">IP Address</th>
                      <th className="py-4 text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] font-display">Load Index</th>
                      <th className="py-4 text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] font-display">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.02]">
                    {[
                      { name: 'Primary Neural Node', ip: '192.168.1.10', load: '12%', status: 'nominal' },
                      { name: 'Edge Relay SG-1', ip: '192.168.1.25', load: '45%', status: 'active' },
                      { name: 'Storage Cluster', ip: '192.168.1.30', load: '8%', status: 'idle' },
                      { name: 'AI Backbone', ip: '10.0.0.12', load: '89%', status: 'optimized' },
                    ].map((node, i) => (
                      <tr key={node.ip} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyber-success shadow-[0_0_8px_#10b981]" />
                            <span className="font-bold text-sm tracking-tight">{node.name}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="text-xs font-mono text-cyber-muted tracking-tight">{node.ip}</span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                             <div className="w-20 h-1 bg-white/5 rounded-full overflow-hidden shadow-inner">
                               <div className="h-full bg-cyber-accent" style={{ width: node.load }} />
                             </div>
                             <span className="text-[10px] font-mono text-cyber-muted">{node.load}</span>
                          </div>
                        </td>
                        <td className="py-4">
                           <span className={cn(
                             "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md border",
                             node.status === 'nominal' || node.status === 'optimized' ? "text-cyber-success border-cyber-success/30 bg-cyber-success/5" : "text-cyber-accent border-cyber-accent/30 bg-cyber-accent/5"
                           )}>
                             {node.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="cyber-panel p-8">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-cyber-success/10 flex items-center justify-center border border-cyber-success/20">
                    <Lock className="text-cyber-success drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold tracking-tight">{current.defenseSystem}</h3>
                    <p className="text-cyber-muted text-sm">{current.noThreats}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <SecurityToggle label={lang === 'ar' ? 'تشابك درع الكم' : 'Quantum Shield Entanglement'} active />
                  <SecurityToggle label={lang === 'ar' ? 'كشف اختراق الذكاء' : 'AI Intrusion Detection'} active />
                  <SecurityToggle label={lang === 'ar' ? 'تخفيف ضغط DDoS' : 'DDoS Pressure Mitigation'} />
                  <SecurityToggle label={lang === 'ar' ? 'حارس الخصوصية على مستوى النواة' : 'Kernel-level Privacy Guard'} active />
                </div>
              </div>
              
              <div className="cyber-panel p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-cyber-card to-cyber-bg border-white/10">
                <div className="w-56 h-56 relative mb-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff05" strokeWidth="4" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="283" strokeDashoffset={isScanning ? 200 : 42} className={cn("transition-all duration-1000", isScanning && "animate-spin-slow")} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-90">
                    <span className="text-5xl font-display font-black text-glow-green">{isScanning ? '...' : '85'}</span>
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-cyber-muted mt-1">{current.safeScore}</span>
                  </div>
                </div>
                <h4 className="font-display font-bold text-xl">{isScanning ? current.scanning : current.hardeningActive}</h4>
                <p className="text-sm text-cyber-muted mt-3 max-w-xs leading-relaxed">
                  {isScanning ? current.scanDesc : (lang === 'ar' ? 'شبكتك محمية حالياً بتشفير متعدد الطبقات وتحليل سلوكي في الوقت الحقيقي.' : 'Your network is currently protected by layered encryption and real-time behavioral analysis.')}
                </p>
                <button 
                  disabled={isScanning}
                  onClick={runSecurityScan}
                  className="mt-8 w-full py-4 bg-cyber-accent text-cyber-bg font-black rounded-2xl shadow-cyber-glow hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
                >
                  {isScanning ? <RefreshCw className="animate-spin" size={18} /> : <ShieldCheck size={20} />}
                  {isScanning ? (lang === 'ar' ? 'جارٍ الفحص...' : 'SCANNING...') : current.runScan}
                </button>
              </div>
            </div>

            <div className="cyber-panel p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <History className="text-cyber-accent" size={24} />
                  <h3 className="text-xl font-bold">{current.securityScanHistory}</h3>
                </div>
                <div className="text-xs font-mono text-cyber-muted uppercase tracking-widest">
                  {lang === 'ar' ? 'إجمالي الفحوصات' : 'Total Scans'}: {scans.length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="py-4 text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.timestamp}</th>
                      <th className="py-4 text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.status}</th>
                      <th className="py-4 text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.detectedThreats}</th>
                      <th className="py-4 text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.details}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {scans.map(scan => (
                      <tr key={scan.id} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-cyber-muted" />
                            <span className="text-sm font-mono">{new Date(scan.timestamp).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <div className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                            scan.status === 'passed' ? "bg-cyber-success/10 text-cyber-success" : 
                            scan.status === 'warning' ? "bg-cyber-warning/10 text-cyber-warning" : 
                            "bg-cyber-critical/10 text-cyber-critical"
                          )}>
                            {scan.status === 'passed' ? <CheckCircle2 size={12} /> : scan.status === 'warning' ? <AlertTriangle size={12} /> : <Ban size={12} />}
                            {scan.status === 'passed' ? current.passed : scan.status === 'warning' ? current.warning : current.alert}
                          </div>
                        </td>
                        <td className="py-4">
                          {scan.threats.length > 0 ? (
                            <div className="flex flex-col gap-1">
                              {scan.threats.map((threat, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-xs text-cyber-critical">
                                  <ShieldAlert size={12} />
                                  {threat}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-cyber-muted italic">{lang === 'ar' ? 'نظيف' : 'Clear'}</span>
                          )}
                        </td>
                        <td className="py-4">
                          <div className="text-[10px] text-cyber-muted font-mono">
                            {lang === 'ar' ? `${scan.filesScanned} عقد تم التحقق منها في ${scan.duration} ثانية` : `${scan.filesScanned} nodes verified in ${scan.duration}s`}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div className="space-y-8">
              <div className="cyber-panel p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Globe className="text-cyber-accent" size={24} />
                  {current.networkPresets}
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.dnsResolver}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['1.1.1.1', '8.8.8.8', '9.9.9.9'].map(dns => (
                        <button key={dns} className="py-2 px-3 bg-white/5 border border-white/10 rounded-lg text-sm hover:border-cyber-accent/50 transition-colors">{dns}</button>
                      ))}
                    </div>
                  </div>
                  <SettingField label={current.mtu} initialValue="1500" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{current.tcpScaling}</span>
                    <SecurityToggle label="" active />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{current.ipv6Tunneling}</span>
                    <SecurityToggle label="" />
                  </div>
                </div>
              </div>

              <div className="cyber-panel p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Lock className="text-cyber-success" size={24} />
                  {current.encryption}
                </h3>
                <div className="space-y-4">
                   <div className="space-y-2">
                    <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.algorithm}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['AES-256-GCM', 'ChaCha20', 'Quantum-Safe', 'None'].map(opt => (
                        <button key={opt} className={cn("py-2 px-3 rounded-lg text-xs transition-all", opt === 'Quantum-Safe' ? "bg-cyber-accent text-cyber-bg font-bold" : "bg-white/5 border border-white/10 hover:border-white/20")}>{opt}</button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                    <div>
                      <p className="font-bold text-sm">{current.trafficObfuscation}</p>
                      <p className="text-xs text-cyber-muted">{current.maskEngine}</p>
                    </div>
                    <div className="w-10 h-5 bg-cyber-success/20 rounded-full p-1">
                      <div className={cn("w-3 h-3 bg-cyber-success rounded-full", lang === 'ar' ? "translate-x-[-1.25rem]" : "translate-x-5")} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="cyber-panel p-8 border-cyber-accent/20 bg-gradient-to-br from-cyber-card to-cyber-bg">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <AiIcon className="text-cyber-accent" size={24} />
                  {current.neuralParams}
                </h3>
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold">{current.predictiveSensitivity}</label>
                      <span className="text-xs font-mono text-cyber-accent">0.85</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-cyber-accent w-[85%]" />
                    </div>
                    <p className="text-[10px] text-cyber-muted italic">{lang === 'ar' ? 'تزيد الحساسية العالية من حمل المعالج ولكنها تحسن توقع الازدحام.' : 'Higher sensitivity increases CPU load but improves congestion anticipation.'}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">{current.deepLearning}</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="bg-cyber-accent text-cyber-bg font-bold py-3 rounded-xl text-sm">{current.realtimeAnalysis}</button>
                      <button className="bg-white/5 border border-white/10 py-3 rounded-xl text-sm text-cyber-muted">{current.batchProcessing}</button>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{current.multiNodeSync}</span>
                      <div className="w-10 h-5 bg-white/5 rounded-full relative">
                        <div className={cn("absolute inset-y-1 w-3 h-3 bg-cyber-muted rounded-full", lang === 'ar' ? "right-1" : "left-1")} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{current.edgeCaching}</span>
                      <div className="w-10 h-5 bg-cyber-accent/20 rounded-full relative">
                        <div className={cn("absolute inset-y-1 w-3 h-3 bg-cyber-accent rounded-full", lang === 'ar' ? "left-1" : "right-1")} />
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all">
                  {current.factoryReset}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Notifications Panel (Overlay) */}
      <AnimatePresence>
        {isAiLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-cyber-bg/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="cyber-panel p-8 max-w-sm w-full text-center space-y-4">
              <div className="relative w-20 h-20 mx-auto">
                <motion.div 
                  className="absolute inset-0 border-4 border-cyber-accent rounded-full border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <AiIcon className="absolute inset-0 m-auto text-cyber-accent h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">{lang === 'ar' ? 'جارٍ حساب متجهات الذكاء...' : 'Computing AI Vectors...'}</h3>
              <p className="text-sm text-cyber-muted">{lang === 'ar' ? 'تحليل أداء الحزمة العميقة عند حافة الشبكة لصياغة أفضل استراتيجية تحسين.' : 'Analyzing deep packet performance at the network edge to formulate the best optimization strategy.'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents
function NavItem({ icon, label, active, onClick, lang, isMobile }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void, lang: string, isMobile?: boolean }) {
  if (isMobile) {
    return (
      <button 
        onClick={onClick}
        className={cn(
          "flex flex-col items-center justify-center gap-1 transition-all duration-300",
          active ? "text-cyber-accent scale-110" : "text-cyber-muted hover:text-white"
        )}
      >
        <span className={cn(
          "p-2 rounded-xl transition-all",
          active && "bg-cyber-accent/10 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
        )}>
          {icon}
        </span>
        <span className="text-[9px] font-bold uppercase tracking-tighter">{label?.split(' ')[0]}</span>
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
        active 
          ? "bg-cyber-accent text-cyber-bg font-bold shadow-[0_10px_20px_rgba(56,189,248,0.2)]" 
          : "text-cyber-muted hover:text-white hover:bg-white/5"
      )}
    >
      <span className={cn("transition-transform duration-500", active ? "scale-110" : "group-hover:scale-110 group-hover:rotate-6")}>
        {icon}
      </span>
      <span className="hidden lg:block text-xs font-display font-bold tracking-widest uppercase">{label}</span>
      {active && <div className={cn("hidden lg:block w-1.5 h-1.5 rounded-full bg-cyber-bg", lang === 'ar' ? "me-auto" : "ms-auto")} />}
    </button>
  );
}

function MetricCard({ label, value, unit, trend, icon, chart }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="cyber-panel p-6 cyber-panel-hover overflow-hidden relative"
    >
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
          <div className="text-cyber-accent drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]">
            {icon}
          </div>
        </div>
        {trend && (
          <span className={cn(
            "text-[10px] font-mono px-2 py-0.5 rounded-lg border",
            trend.startsWith('+') || trend === 'stable' ? "text-cyber-success border-cyber-success/30 bg-cyber-success/5" : "text-cyber-critical border-cyber-critical/30 bg-cyber-critical/5"
          )}>
            {trend}
          </span>
        )}
      </div>
      <div className="relative z-10">
        <div className="text-4xl font-display font-black tracking-tight text-glow-blue flex items-baseline gap-1">
          {value}
          <span className="text-cyber-muted text-sm font-normal font-sans">{unit}</span>
        </div>
        <p className="text-[10px] uppercase font-bold text-cyber-muted tracking-[0.25em] mt-2 font-display">{label}</p>
      </div>

      {/* Mini Sparkline Background */}
      <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10 pointer-events-none grayscale group-hover:grayscale-0 transition-all">
        {chart && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart.map((v: number, i: number) => ({ v, i }))}>
              <Area type="monotone" dataKey="v" stroke="#38bdf8" fill="#38bdf8" strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-5 bg-white/5 rounded-2xl border border-white/5 group hover:border-cyber-accent/20 transition-all duration-300">
      <div className="text-[10px] text-cyber-muted uppercase font-bold tracking-[0.2em] mb-1 font-display">{label}</div>
      <div className="text-sm font-bold tracking-tight font-mono whitespace-nowrap overflow-hidden text-ellipsis">{value}</div>
    </div>
  );
}

function ModeButton({ active, icon, label, desc, onClick, lang }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-start group relative overflow-hidden",
        active 
          ? "bg-cyber-accent/5 border-cyber-accent/40 text-cyber-text shadow-[inset_0_0_20px_rgba(56,189,248,0.05)]" 
          : "bg-transparent border-white/5 hover:border-white/20 text-cyber-muted hover:text-cyber-text"
      )}
    >
      <div className={cn(
        "p-3 rounded-xl transition-all duration-500",
        active ? "bg-cyber-accent text-cyber-bg shadow-cyber-glow" : "bg-white/5 group-hover:bg-white/10"
      )}>
        {icon}
      </div>
      <div className="flex-1">
        <div className={cn("text-xs font-bold uppercase tracking-widest", active && "text-cyber-accent")}>{label}</div>
        <div className="text-[10px] opacity-60 mt-0.5">{desc}</div>
      </div>
      {active && <ChevronRight className={cn("ms-auto text-cyber-accent animate-pulse", lang === 'ar' && "rotate-180")} size={16} />}
    </button>
  );
}

function ChartToggle({ label, active }: { label: string, active?: boolean }) {
  return (
    <button className={cn(
      "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
      active ? "bg-cyber-accent text-cyber-bg shadow-cyber-glow" : "bg-white/5 text-cyber-muted hover:bg-white/10"
    )}>
      {label}
    </button>
  );
}

function LogLine({ type, msg }: any) {
  const color = {
    success: 'text-cyber-success',
    warning: 'text-cyber-warning',
    info: 'text-cyber-accent',
    error: 'text-cyber-critical'
  }[type as 'success' | 'warning' | 'info' | 'error'] || 'text-cyber-muted';

  return (
    <div className="flex gap-3 py-1 border-b border-white/[0.02] last:border-0">
      <span className={cn("font-mono font-bold whitespace-nowrap opacity-50 text-[10px]", color)}>[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit'})}]</span>
      <span className="flex-1 text-cyber-text/80 text-[11px] truncate">{msg}</span>
    </div>
  );
}

function ModuleToggle({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3.5 bg-white/5 rounded-2xl border border-white/5 group hover:border-white/10 transition-colors">
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg transition-colors", active ? "bg-cyber-accent/20 text-cyber-accent" : "bg-white/5 text-cyber-muted")}>
          {icon}
        </div>
        <span className={cn("text-xs font-bold tracking-tight", !active && "text-cyber-muted")}>{label}</span>
      </div>
      <div className={cn(
        "w-10 h-5 rounded-full transition-all duration-300 relative",
        active ? "bg-cyber-accent" : "bg-white/10"
      )}>
        <motion.div 
          className="absolute top-1 bottom-1 w-3 bg-white rounded-full shadow-lg"
          animate={{ x: active ? (document.dir === 'rtl' ? -20 : 20) : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ [document.dir === 'rtl' ? 'right' : 'left']: '4px' }}
        />
      </div>
    </div>
  );
}

function SettingField({ label, initialValue }: { label: string, initialValue: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] font-display">{label}</label>
      <input 
        type="text" 
        defaultValue={initialValue}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyber-accent/50 outline-none transition-all font-mono"
      />
    </div>
  );
}

function SecurityToggle({ label, active }: { label: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
      <span className={cn("text-sm font-bold tracking-tight", !active && "text-cyber-muted")}>{label}</span>
      <div className={cn(
        "w-10 h-5 rounded-full transition-all duration-300 relative cursor-pointer",
        active ? "bg-cyber-success" : "bg-white/10"
      )}>
        <motion.div 
          className="absolute top-1 bottom-1 w-3 bg-white rounded-full shadow-lg"
          animate={{ x: active ? (document.dir === 'rtl' ? -20 : 20) : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ [document.dir === 'rtl' ? 'right' : 'left']: '4px' }}
        />
      </div>
    </div>
  );
}
