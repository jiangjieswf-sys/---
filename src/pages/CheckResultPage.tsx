import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  ArrowLeft, Download, AlertTriangle, CheckCircle2, 
  AlertCircle, ChevronRight, Filter, BarChart3, 
  PieChart as PieChartIcon, ListFilter, Search,
  Info, ExternalLink, LayoutList, FileSearch,
  ChevronDown, ChevronUp, HelpCircle, XCircle,
  Printer, Settings, ChevronLeft, ZoomIn, ZoomOut, FileText, BarChart2,
  Layout, Map, Calendar, ShieldCheck, Users, ClipboardCheck, HardHat, Leaf, Briefcase, CloudRain, Lock, Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, 
  PolarAngleAxis, Radar, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';
import { useStore } from '../store/useStore';
import { ScoringResult, RiskLevel, ScoringPoint, CreditCheckItem, FirstLevelPoint } from '../types';
import { 
  MOCK_TECHNICAL_DATA, 
  MOCK_SCORING_RESULT, 
  MOCK_CREDIT_RESULTS 
} from '../constants/mockTechnicalData';
import { Button } from '../components/UI/Button';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CheckSteps } from '../components/Check/CheckSteps';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}




export const CheckResultPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { projects } = useStore();
  const project = projects.find(p => p.id === id);

  const checkType = searchParams.get('type') || 'credit';
  const isCredit = checkType === 'credit';

  // File Switcher States
  const [activeFileId, setActiveFileId] = useState<string>('f1');
  const mockFiles = [
    { id: 'f1', name: '投标文件-技术标-中建八局.pdf', score: 68.5, category: 'technical' },
    { id: 'f2', name: '投标文件-技术标-上海建工.pdf', score: 72.3, category: 'technical' },
    { id: 'f3', name: '投标文件-技术标-江苏建工.pdf', score: 65.8, category: 'technical' },
    { id: 'f4', name: '资信证明-中建八局.pdf', score: 95, category: 'credit' },
  ];

  const filteredFiles = useMemo(() => {
    return mockFiles.filter(f => f.category === checkType);
  }, [checkType, mockFiles]);

  // Update active file if current one is filtered out
  React.useEffect(() => {
    if (filteredFiles.length > 0 && !filteredFiles.find(f => f.id === activeFileId)) {
      setActiveFileId(filteredFiles[0].id);
    }
  }, [filteredFiles, activeFileId]);

  // Handle Secondary Point Click
  const handleSecondaryPointClick = (id: string) => {
    setActiveSecondaryPointId(id);
    
    // Find the element in the PDF preview
    const element = document.getElementById(`tech-target-${id}`);
    if (element && techPdfScrollRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Technical Check States
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [showTechDirectory, setShowTechDirectory] = useState(false);
  const [techTargetPage, setTechTargetPage] = useState<string>('1');
  
  const techDirectory = [
    { title: '第一章 施工组织总体设计方案', page: 1 },
    { title: '1.1 工程概况与编制依据', page: 1 },
    { title: '1.2 施工总体部署与标段划分', page: 2 },
    { title: '1.3 关键施工技术与危大工程专项方案', page: 3 },
    { title: '1.4 质量、安全及文明施工目标', page: 3 },
    { title: '第二章 施工现场平面布置', page: 4 },
    { title: '2.1 施工现场总平面布置图', page: 4 },
    { title: '2.2 临时设施布置', page: 5 },
    { title: '第三章 施工进度计划', page: 6 },
    { title: '3.1 施工总进度计划表', page: 6 },
    { title: '3.2 关键节点工期保证措施', page: 7 },
  ];
  React.useEffect(() => {
    setActiveSecondaryPointId(null);
  }, [activeCategory]);

  const [filterType, setFilterType] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Credit Check States
  const [viewMode, setViewMode] = useState<'list' | 'file'>('list');
  const [creditFilter, setCreditFilter] = useState<'all' | 'fail' | 'pass' | 'manual' | 'warning' | 'skip'>('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['c1']));
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [activeResultId, setActiveResultId] = useState<string | null>(null);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Technical Check Secondary Point Selection
  const [activeSecondaryPointId, setActiveSecondaryPointId] = useState<string | null>(null);
  const techPdfScrollRef = React.useRef<HTMLDivElement>(null);

  // Default positioning for File View
  React.useEffect(() => {
    if (viewMode === 'file') {
      const firstFail = MOCK_CREDIT_RESULTS.find(i => i.status === 'fail');
      const firstWarning = MOCK_CREDIT_RESULTS.find(i => i.status === 'warning');
      const firstManual = MOCK_CREDIT_RESULTS.find(i => i.status === 'manual');
      const target = firstFail || firstWarning || firstManual || MOCK_CREDIT_RESULTS[0];
      
      if (target) {
        const page = parseInt(target.responseLocation.match(/P(\d+)/)?.[1] || '1');
        setPdfPage(page);
        setActiveResultId(target.id);
      }
    }
  }, [viewMode]);

  // Mock highlight positions based on result ID
  const getHighlightStyle = (pageIndex: number) => {
    if (!activeResultId) return { display: 'none' };
    
    // Fake positions for demonstration
    const positions: Record<string, { top: string, height: string, page: number }> = {
      'c1': { top: '300px', height: '60px', page: 45 },
      'c2': { top: '450px', height: '80px', page: 58 },
      'c3': { top: '600px', height: '100px', page: 65 },
      'c4': { top: '200px', height: '50px', page: 80 },
      'c5': { top: '400px', height: '70px', page: 92 },
      'c6': { top: '350px', height: '120px', page: 105 },
      'c7': { top: '550px', height: '90px', page: 110 },
      'c8': { top: '250px', height: '60px', page: 120 },
      'c9': { top: '400px', height: '80px', page: 135 },
      'c10': { top: '500px', height: '60px', page: 145 },
    };

    const pos = positions[activeResultId] || { top: '300px', height: '80px', page: 45 };
    
    const highlightPageIndex = pos.page > 60 ? 1 : 0;

    if (highlightPageIndex !== pageIndex) {
      return { display: 'none' };
    }
    
    return {
      top: pos.top,
      height: pos.height,
      display: 'block',
      transition: 'all 0.3s ease-in-out'
    };
  };

  React.useEffect(() => {
    if (activeResultId && scrollContainerRef.current) {
      const positions: Record<string, { top: string, height: string, page: number }> = {
        'c1': { top: '300px', height: '60px', page: 45 },
        'c2': { top: '450px', height: '80px', page: 58 },
        'c3': { top: '600px', height: '100px', page: 65 },
        'c4': { top: '200px', height: '50px', page: 80 },
        'c5': { top: '400px', height: '70px', page: 92 },
        'c6': { top: '350px', height: '120px', page: 105 },
        'c7': { top: '550px', height: '90px', page: 110 },
        'c8': { top: '250px', height: '60px', page: 120 },
        'c9': { top: '400px', height: '80px', page: 135 },
        'c10': { top: '500px', height: '60px', page: 145 },
      };

      const pos = positions[activeResultId] || { top: '300px', height: '80px', page: 45 };
      
      const topValue = parseInt(pos.top.replace('px', ''));
      const heightValue = parseInt(pos.height.replace('px', ''));
      const containerHeight = scrollContainerRef.current.clientHeight;
      
      const highlightPageIndex = pos.page > 60 ? 1 : 0;
      
      const pageOffset = highlightPageIndex * (1000 + 32);
      const scrollTop = pageOffset + topValue - (containerHeight / 2) + (heightValue / 2) + 32; // 32 is p-8 padding
      
      scrollContainerRef.current.scrollTo({
        top: Math.max(0, scrollTop),
        behavior: 'smooth'
      });
    }
  }, [activeResultId]);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const filteredCreditItems = useMemo(() => {
    if (creditFilter === 'all') return MOCK_CREDIT_RESULTS;
    return MOCK_CREDIT_RESULTS.filter(item => item.status === creditFilter);
  }, [creditFilter]);

  if (!project) {
    return <div className="p-8 text-center">项目不存在</div>;
  }
  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getScoreTextColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-50';
    if (percentage >= 60) return 'bg-blue-50';
    if (percentage >= 40) return 'bg-yellow-50';
    return 'bg-red-50';
  };

  const getScoreBorderColor = (percentage: number) => {
    if (percentage >= 80) return 'border-green-100';
    if (percentage >= 60) return 'border-blue-100';
    if (percentage >= 40) return 'border-yellow-100';
    return 'border-red-100';
  };

  const renderTechnicalView = () => {
    const chartData = MOCK_TECHNICAL_DATA.map(c => ({
      subject: c.title.length > 6 ? c.title.substring(0, 6) + '...' : c.title,
      fullSubject: c.title,
      score: c.score,
      maxScore: c.maxScore,
      percentage: c.percentage,
    }));

    return (
      <div className="flex gap-6 min-h-[calc(100vh-200px)]">
        {/* Left Sidebar Navigation */}
        <div className="w-64 shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-1 sticky top-6 h-fit">
          <div className="px-3 py-2 mb-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">评审维度切换</h3>
          </div>
          <button
            onClick={() => setActiveCategory('全部')}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeCategory === '全部' ? "bg-brand text-white shadow-md shadow-brand/20" : "text-gray-600 hover:bg-gray-50"
            )}
          >
            <PieChartIcon size={18} />
            综合评价
          </button>
          <div className="h-px bg-gray-100 my-2 mx-2" />
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-1">
            {MOCK_TECHNICAL_DATA.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveCategory(item.title)}
                className={cn(
                  "w-full flex items-start gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-left",
                  activeCategory === item.title ? "bg-brand/10 text-brand" : "text-gray-500 hover:bg-gray-50"
                )}
              >
                <span className="shrink-0 mt-0.5 opacity-50">{idx + 1}.</span>
                <span className="line-clamp-2">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 min-w-0 space-y-6 pb-12">
          {activeCategory === '全部' ? (
            <>
              {/* 1. Overall Score & Summary */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-gray-900">技术标智能评审报告</h2>
                      <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full">合格</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
                      <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gray-300" /> 总分：{MOCK_SCORING_RESULT.maxTotalScore}分</span>
                      <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand" /> 匹配度：{((MOCK_SCORING_RESULT.totalScore / MOCK_SCORING_RESULT.maxTotalScore) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="48" cy="48" r="44" stroke="#e5e7eb" strokeWidth="8" fill="transparent" />
                        <circle 
                          cx="48" cy="48" r="44" stroke="#3b82f6" strokeWidth="8" fill="transparent" 
                          strokeDasharray={276.46} 
                          strokeDashoffset={276.46 * (1 - MOCK_SCORING_RESULT.totalScore / MOCK_SCORING_RESULT.maxTotalScore)}
                          strokeLinecap="round"
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-gray-900">{MOCK_SCORING_RESULT.totalScore}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">得分</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex items-center gap-2">
                        <Download size={18} /> 导出报告
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  {/* Top Section: Evaluation, Radar & Scores - 3 Column Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Column 1: Expert Evaluation */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 flex flex-col h-[480px] shadow-sm">
                      <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Info size={20} className="text-brand" />
                        核心评价
                      </h3>
                      
                      <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed overflow-y-auto no-scrollbar flex-1">
                        <p className="first-letter:text-2xl first-letter:font-bold first-letter:text-brand first-letter:mr-1 first-letter:float-left text-justify line-height-relaxed">
                          {MOCK_SCORING_RESULT.overallEvaluation}
                        </p>
                      </div>
                    </div>

                    {/* Column 2: Radar Chart */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 flex flex-col h-[480px] shadow-sm">
                      <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 flex items-center gap-2">
                        <PieChartIcon size={14} className="text-brand" />
                        分类匹配度分布
                      </h3>
                      
                      <div className="flex-1 flex items-center justify-center min-h-0">
                        <div className="w-full h-full relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                              <PolarGrid stroke="#e5e7eb" />
                              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 9, fontWeight: 500 }} />
                              <Radar name="匹配度" dataKey="percentage" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                              <Tooltip 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                formatter={(value: number) => [`${value}%`, '匹配度']}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    {/* Column 3: Score List with Progress Bars */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 flex flex-col h-[480px] shadow-sm">
                      <h3 className="text-xs font-bold text-gray-400 uppercase mb-6 flex items-center gap-2">
                        <BarChart3 size={14} className="text-brand" />
                        得分详情
                      </h3>
                      
                      <div className="flex-1 overflow-y-auto no-scrollbar space-y-5">
                        {chartData.map((item, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-gray-700 truncate pr-2" title={item.fullSubject}>
                                {item.subject}
                              </span>
                              <div className="flex items-baseline gap-1">
                                <span className={cn("text-sm font-black", getScoreTextColor(item.percentage))}>
                                  {item.score}
                                </span>
                                <span className="text-[10px] text-gray-400 font-medium">分</span>
                              </div>
                            </div>
                            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${item.percentage}%` }}
                                transition={{ duration: 1, delay: idx * 0.1 }}
                                className={cn("h-full rounded-full", 
                                  item.percentage >= 80 ? 'bg-green-500' : 
                                  item.percentage >= 60 ? 'bg-blue-500' : 
                                  item.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                )}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Core Problems & Improvement Ideas - Redesigned with vibrant Bento style */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/30">
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Settings size={18} className="text-brand" />
                    核心问题及改进思路
                  </h3>
                </div>
                <div className="p-8 flex flex-wrap gap-6">
                  {MOCK_SCORING_RESULT.coreProblems.map((prob, probIdx) => {
                    const styles = [
                      { bg: 'bg-blue-50', border: 'border-blue-100', iconBg: 'bg-blue-500', text: 'text-blue-700', icon: <Settings size={20} /> },
                      { bg: 'bg-emerald-50', border: 'border-emerald-100', iconBg: 'bg-emerald-500', text: 'text-emerald-700', icon: <CheckCircle2 size={20} /> },
                      { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-500', text: 'text-amber-700', icon: <Info size={20} /> },
                      { bg: 'bg-indigo-50', border: 'border-indigo-100', iconBg: 'bg-indigo-500', text: 'text-indigo-700', icon: <FileSearch size={20} /> }
                    ][probIdx % 4];

                    return (
                      <div key={probIdx} className={cn(
                        "relative p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group flex-1 min-w-[280px]",
                        styles.bg, styles.border
                      )}>
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg transition-transform group-hover:scale-110",
                          styles.iconBg
                        )}>
                          {styles.icon}
                        </div>
                        
                        <div className="mb-3">
                          <span className={cn("text-[10px] font-bold uppercase tracking-widest opacity-60", styles.text)}>
                            SUGGESTION {probIdx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-gray-900 mt-1">{prob.title}</h4>
                        </div>
                        
                        <p className="text-[11px] text-gray-600 leading-relaxed text-justify">
                          {prob.content}
                        </p>

                        {/* Subtle background number */}
                        <div className="absolute -right-2 -bottom-4 text-6xl font-black text-black/5 select-none group-hover:text-black/10 transition-colors">
                          {probIdx + 1}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Inspection Details Grid */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-50 bg-brand/5">
                  <h3 className="text-base font-bold text-brand flex items-center gap-2">
                    <LayoutList size={20} />
                    评分点检查详情
                  </h3>
                </div>
                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {MOCK_TECHNICAL_DATA.map((item, idx) => (
                    <div 
                      key={item.id} 
                      onClick={() => setActiveCategory(item.title)}
                      className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand/30 hover:bg-white hover:shadow-md transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs transition-colors",
                            activeCategory === item.title ? "bg-brand text-white" : "bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white"
                          )}>
                            {idx + 1}
                          </div>
                          <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                        </div>
                        <div className="text-right">
                          <div className={cn("text-lg font-bold", getScoreTextColor(item.percentage))}>
                            {item.score} <span className="text-[10px] text-gray-400 font-normal">/ {item.maxScore}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        {/* Response Evaluation - Styled as per image */}
                        <div className="mb-6 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center">
                              <Info size={14} className="text-gray-400" />
                            </div>
                            <h5 className="text-sm font-bold text-gray-900">评分点响应情况评价</h5>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {item.pointEvaluation}
                          </p>
                        </div>

                        {/* Analysis List - Unified Container */}
                        <div className="space-y-4">
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">关键检查点匹配及响应分析</div>
                          <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50 overflow-hidden shadow-sm">
                            {item.secondaryPoints.slice(0, 2).map((sec, sIdx) => (
                              <div key={sIdx} className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center justify-between mb-3">
                                  <div className="flex items-center gap-2 truncate">
                                    <CheckCircle2 size={14} className="text-brand shrink-0" />
                                    <span className="text-xs font-bold text-gray-700 truncate">{sec.title}</span>
                                  </div>
                                  <span className="text-[10px] font-bold text-brand shrink-0 ml-2">{sec.totalScore}分</span>
                                </div>
                                <p className="text-[11px] text-gray-500 leading-relaxed whitespace-normal break-words text-justify">
                                  {sec.analysis || '响应内容基本完整，符合招标文件要求。'}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inspection Details Grid was here */}
            </>
          ) : (
            /* Category Specific View with PDF Preview */
            <div className="flex gap-6 h-full min-h-0">
              {/* Left: PDF Preview (65%) - Increased width */}
              <div className="w-[65%] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-brand" />
                    <span className="text-xs font-bold text-gray-700">技术标投标文件.pdf</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-2 py-1 shadow-sm">
                      <span className="text-[10px] text-gray-400 font-bold">跳转至</span>
                      <input 
                        type="text" 
                        value={techTargetPage}
                        onChange={(e) => setTechTargetPage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            const p = parseInt(techTargetPage);
                            if (!isNaN(p)) {
                              const el = document.getElementById(`tech-page-${p}`);
                              if (el && techPdfScrollRef.current) {
                                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }
                            }
                          }
                        }}
                        className="w-8 text-center text-[10px] font-bold text-gray-900 focus:outline-none"
                      />
                      <span className="text-[10px] text-gray-400">/ 156</span>
                    </div>
                    <button 
                      onClick={() => setShowTechDirectory(!showTechDirectory)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                        showTechDirectory ? "bg-brand text-white shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                      )}
                    >
                      <LayoutList size={14} />
                      查看目录
                    </button>
                    <div className="h-4 w-px bg-gray-200" />
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-gray-200 rounded"><ZoomOut size={14} /></button>
                      <span className="text-[10px] font-bold">100%</span>
                      <button className="p-1 hover:bg-gray-200 rounded"><ZoomIn size={14} /></button>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex overflow-hidden">
                  {/* Directory Sidebar */}
                  <AnimatePresence>
                    {showTechDirectory && (
                      <motion.div 
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 220, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="border-r border-gray-100 bg-gray-50/50 flex flex-col overflow-hidden shrink-0"
                      >
                        <div className="p-4 border-b border-gray-100 bg-white/50">
                          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">文档目录</h4>
                        </div>
                        <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1">
                          {techDirectory.map((item, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                const el = document.getElementById(`tech-page-${item.page}`);
                                if (el && techPdfScrollRef.current) {
                                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                                setTechTargetPage(item.page.toString());
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white hover:shadow-sm transition-all group"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className={cn(
                                  "text-[10px] leading-relaxed transition-colors",
                                  item.title.startsWith('第') ? "font-bold text-gray-900" : "text-gray-600 group-hover:text-brand"
                                )}>
                                  {item.title}
                                </span>
                                <span className="text-[9px] text-gray-400 font-mono mt-0.5">{item.page}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex-1 bg-gray-100 overflow-y-auto p-6 space-y-6 no-scrollbar" ref={techPdfScrollRef}>
                    {Array.from({ length: 15 }, (_, i) => i + 1).map(page => (
                      <div 
                        key={page} 
                        id={`tech-page-${page}`}
                        className="w-full aspect-[1/1.414] bg-white shadow-md rounded border border-gray-200 relative p-12 flex flex-col gap-6 overflow-hidden shrink-0"
                      >
                      {/* Realistic PDF Content */}
                      <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-2">
                        <div className="h-10 w-10 bg-gray-200 rounded-sm flex items-center justify-center text-[8px] font-bold text-gray-400 border border-gray-100">LOGO</div>
                        <div className="text-right">
                          <p className="font-mono text-[8px] text-gray-400 tracking-tighter">DOCUMENT ID: NT-ZL-2024-PAGE-{page}</p>
                          <p className="font-bold text-gray-300 text-[10px]">INTERNAL CONFIDENTIAL</p>
                        </div>
                      </div>

                      {page === 1 && (
                        <div className="space-y-5 text-[11px] leading-relaxed text-gray-700">
                          <h1 
                            id="tech-target-0"
                            className={cn(
                              "text-base font-bold text-gray-900 mb-6 text-center border-b-2 border-gray-900 pb-4 transition-colors duration-500",
                              activeSecondaryPointId === '0' ? "bg-brand/10 ring-4 ring-brand/5 rounded" : ""
                            )}
                          >
                            第一章 施工组织总体设计方案
                          </h1>
                          <div className="space-y-4">
                            <div 
                              id="tech-target-4"
                              className={cn(
                                "transition-colors duration-500 p-1",
                                activeSecondaryPointId === '4' ? "bg-brand/10 ring-4 ring-brand/5 rounded" : ""
                              )}
                            >
                              <p className="font-bold text-gray-900 border-l-4 border-brand pl-3 mb-2 text-xs">1.1 工程概况与编制依据</p>
                              <p className="text-justify indent-6">本项目位于南通市创新区静海大道以东、观阳路以南，总建筑面积约40130平方米。其中地上面积35132平方米，地下4998平方米。编制依据严格遵循招标文件要求、国家现行GB50300系列施工质量验收规范及南通市地方性建筑管理条例。我方在接到招标文件后，组织了由资深项目经理带队的现场踏勘小组，对周边交通、地质条件及周边学校运行情况进行了深度调研。</p>
                              <p className="text-justify indent-6 mt-2">针对本项目教学楼（4层）、体育馆（3层）、食堂（3层）等单体分布特点，我方提出了“分区平行、分段流水”的总体施工设想。通过科学划分施工段，旨在最大限度地利用场地资源，缩短工序衔接时间，确保在450日历天内高质量完工。计划开工日期为2024年2月25日，竣工日期为2025年5月20日。我方承诺将派遣具有鲁班奖创优经验的核心管理团队常驻现场，实行精细化管理。</p>
                              <p className="text-justify indent-6 mt-2">编制过程中，我们特别参考了《南通市建筑施工安全文明工地创建标准》以及最新的《绿色建筑评价标准》，力求将本项目打造成为南通市创新区的教育建筑标杆。方案中不仅包含了常规的土建、安装内容，还针对学校特有的实验室系统、体育馆大跨度结构以及智慧校园基础设施建设制定了详尽的专项技术措施。</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                              <p className="font-bold text-gray-900 mb-2 text-[10px]">项目关键参数表：</p>
                              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-[9px]">
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>建筑高度(教学楼)</span><span className="font-bold">18.35m</span></div>
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>结构形式</span><span className="font-bold">框架结构</span></div>
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>耐火等级</span><span className="font-bold">地上二级/地下一级</span></div>
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>抗震等级</span><span className="font-bold">抗震二级</span></div>
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>防水等级</span><span className="font-bold">一级防水</span></div>
                                <div className="flex justify-between border-b border-gray-200 pb-1"><span>节能标准</span><span className="font-bold">65%节能设计</span></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {page === 2 && (
                        <div className="space-y-5 text-[11px] leading-relaxed text-gray-700">
                          <h2 
                            id="tech-target-1"
                            className={cn(
                              "text-sm font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 transition-colors duration-500",
                              activeSecondaryPointId === '1' ? "bg-brand/10 ring-4 ring-brand/5 rounded" : ""
                            )}
                          >
                            1.2 施工总体部署与标段划分
                          </h2>
                          <div className="space-y-4">
                            <p className="text-justify indent-6">根据工程规模、结构形式及工期要求，我方将本项目划分为两个主要施工阶段：基础/地下结构阶段与地上主体结构阶段。地下结构划分为2个大区、14个施工段；地上结构按单体功能划分为9个独立作业区（1区体育馆、2区图文中心、3-7区教学楼、8区食堂）。</p>
                            <div 
                              id="tech-target-2"
                              className={cn(
                                "h-48 w-full bg-gray-50 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center gap-3 text-[10px] text-gray-400 transition-all duration-500",
                                activeSecondaryPointId === '2' ? "bg-brand/5 border-brand/30 ring-4 ring-brand/5" : ""
                              )}
                            >
                              <div className={cn(
                                "w-14 h-14 rounded-full flex items-center justify-center transition-colors",
                                activeSecondaryPointId === '2' ? "bg-brand/10 text-brand" : "bg-gray-100"
                              )}>
                                <Map size={24} />
                              </div>
                              <span className={cn("font-bold uppercase tracking-widest transition-colors", activeSecondaryPointId === '2' ? "text-brand" : "")}>[ 施工总平面布置图 - 基础施工阶段 ]</span>
                              <span className="opacity-60 italic">FIG 1.2.1 - SITE PLAN LAYOUT (FOUNDATION STAGE)</span>
                            </div>
                            <p className="text-justify indent-6">现场部署5台塔吊（QTZ6010，臂长60m），实现垂直运输全覆盖。施工流程遵循“先地下后地上、先主体后围护、先结构后装修”的原则，确保各工种穿插作业有序进行。</p>
                          </div>
                        </div>
                      )}

                      {page === 3 && (
                        <div className="space-y-5 text-[11px] leading-relaxed text-gray-700">
                          <h2 
                            id="tech-target-3"
                            className={cn(
                              "text-sm font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 transition-colors duration-500",
                              activeSecondaryPointId === '3' ? "bg-brand/10 ring-4 ring-brand/5 rounded" : ""
                            )}
                          >
                            1.3 关键施工技术与危大工程专项方案
                          </h2>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 bg-brand/5 rounded-lg border border-brand/10">
                                <p className="font-bold text-brand mb-1 text-[10px]">深基坑支护</p>
                                <p className="text-[9px] leading-snug">开挖深度6.05m，采用排桩+内支撑体系，设置24小时自动化变形监测点。</p>
                              </div>
                              <div className="p-3 bg-brand/5 rounded-lg border border-brand/10">
                                <p className="font-bold text-brand mb-1 text-[10px]">高支模工程</p>
                                <p className="text-[9px] leading-snug">体育馆层高13.98m，采用盘扣式脚手架支撑系统，严格执行专家论证方案。</p>
                              </div>
                            </div>
                            <p className="text-justify indent-6">针对大跨度钢结构（图文中心36.95m高支模区域），我方将采用BIM 5D管理平台进行全过程模拟。机电安装推行管线综合布置（Revit管综）与工厂化预制技术，减少现场动火作业，提升安装精度。</p>
                            <div className="space-y-2 mt-4">
                              <p className="font-bold text-gray-900 text-xs">1.4 质量、安全及文明施工目标</p>
                              <ul className="list-disc pl-5 space-y-1 text-[10px]">
                                <li>质量目标：确保工程质量达到国家现行验收合格标准，争创精品工程。</li>
                                <li>安全目标：实现“零事故、零伤亡”，创建省级安全文明施工标准化示范工地。</li>
                                <li>环保目标：裸土100%覆盖，进出车辆100%冲洗，达到国家绿色施工评价标准。</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}

                      {page > 3 && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-300 space-y-4">
                          <FileText size={48} strokeWidth={1} />
                          <div className="text-center">
                            <p className="text-sm font-bold uppercase tracking-widest">Page {page}</p>
                            <p className="text-[10px]">Content for this section is being rendered...</p>
                          </div>
                          <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden mt-4">
                            <div className="h-full bg-gray-200 w-1/3 animate-pulse" />
                          </div>
                        </div>
                      )}
                      
                      {/* Highlight for active category */}
                      {/* Removed blue highlight box as requested */}
                      
                      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-gray-300 font-mono tracking-widest">
                        PAGE {page} OF 156
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Evaluation Details (35%) - Reduced width */}
              <div className="w-[35%] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full">
                <div className="flex-1 overflow-y-auto no-scrollbar">
                  {MOCK_TECHNICAL_DATA.filter(c => c.title === activeCategory).map((cat, idx) => (
                    <div key={idx} className="p-6 space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                            <FileSearch size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-gray-900 break-words whitespace-normal leading-tight">{cat.title}</h3>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[11px] text-gray-500">编号：P{idx + 1}</span>
                              <span className="px-1.5 py-0.5 bg-green-100 text-green-600 text-[9px] font-bold rounded">匹配度 {cat.percentage}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-[10px] text-gray-400 font-bold uppercase mb-0.5">得分</div>
                          <div className={cn("text-2xl font-bold flex items-baseline justify-end gap-0.5", getScoreTextColor(cat.percentage))}>
                            {cat.score} <span className="text-xs text-gray-300 font-normal">/ {cat.maxScore}</span>
                          </div>
                        </div>
                      </div>

                      {/* Point-Specific Comprehensive Evaluation */}
                      <div className="bg-green-50/50 border border-green-100/50 rounded-xl p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
                            <Info size={12} className="text-green-600" />
                          </div>
                          <h5 className="text-xs font-bold text-green-900">评分点响应情况评价</h5>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {cat.pointEvaluation}
                        </p>
                      </div>

                      <div className="space-y-10">
                        {cat.secondaryPoints.map((sec, sIdx) => (
                          <div 
                            key={sIdx} 
                            className={cn(
                              "relative pl-6 cursor-pointer transition-all duration-300 group/sec",
                              activeSecondaryPointId === sIdx.toString() ? "scale-[1.02]" : "hover:scale-[1.01]"
                            )}
                            onClick={() => handleSecondaryPointClick(sIdx.toString())}
                          >
                            {/* Vertical line for hierarchy */}
                            <div className={cn(
                              "absolute left-0 top-0 bottom-0 w-px transition-colors duration-300",
                              activeSecondaryPointId === sIdx.toString() ? "bg-brand" : "bg-gray-100 group-hover/sec:bg-brand/30"
                            )} />
                            
                            {/* Secondary Point Header */}
                            <div className="flex items-start justify-between gap-3 mb-4 relative">
                              {/* Dot on the line */}
                              <div className={cn(
                                "absolute -left-[27px] top-2 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm transition-all duration-300",
                                activeSecondaryPointId === sIdx.toString() ? "bg-brand scale-125" : "bg-brand group-hover/sec:scale-110"
                              )} />
                              
                              <div className="flex items-center gap-2.5 min-w-0">
                                <h4 className={cn(
                                  "text-sm font-bold leading-relaxed break-words transition-colors duration-300",
                                  activeSecondaryPointId === sIdx.toString() ? "text-brand" : "text-gray-900 group-hover/sec:text-brand"
                                )}>{sec.title}</h4>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">得分</span>
                                <span className="text-lg font-bold text-brand leading-none">{sec.totalScore}</span>
                              </div>
                            </div>

                            {/* Analysis Summary - Clean style without abrupt borders */}
                            {sec.analysis && (
                              <div className="mb-6 ml-2 p-4 bg-gray-50/80 rounded-xl relative group">
                                <div className="flex items-center gap-2 mb-2">
                                  <Search size={12} className="text-gray-400" />
                                  <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500">关键检查点匹配及响应分析</span>
                                </div>
                                <p className="text-[11px] text-gray-600 leading-relaxed">
                                  {sec.analysis}
                                </p>
                              </div>
                            )}

                            {/* Third-level Points - List style with further indentation */}
                            <div className="space-y-6 ml-4">
                              {sec.details.map((third, tIdx) => (
                                <div key={tIdx} className="relative group">
                                  <div className="flex items-start justify-between mb-1.5 gap-3">
                                    <div className="flex items-start gap-2 min-w-0">
                                      <div className="w-5 h-5 rounded-lg bg-brand/5 text-brand flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors mt-0.5">
                                        <CheckCircle2 size={12} />
                                      </div>
                                      <span className="text-[11px] font-bold text-gray-700 leading-relaxed break-words">{third.title}</span>
                                    </div>
                                    <div className="flex items-center gap-1 shrink-0 mt-1">
                                      <span className="text-[8px] text-gray-400 font-bold uppercase">得分</span>
                                      <span className="text-xs font-bold text-gray-900">{third.score}</span>
                                    </div>
                                  </div>
                                  <div className="pl-7">
                                    <p className="text-[10px] text-gray-500 leading-relaxed text-justify border-l border-gray-100 pl-3">
                                      {third.reason}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCreditView = () => {
    const failCount = MOCK_CREDIT_RESULTS.filter(i => i.status === 'fail').length;
    const passCount = MOCK_CREDIT_RESULTS.filter(i => i.status === 'pass').length;
    const manualCount = MOCK_CREDIT_RESULTS.filter(i => i.status === 'manual').length;
    const warningCount = MOCK_CREDIT_RESULTS.filter(i => i.status === 'warning').length;
    const skipCount = MOCK_CREDIT_RESULTS.filter(i => i.status === 'skip').length;

    const summaryStatus = failCount > 0 ? 'fail' : warningCount > 0 ? 'warning' : manualCount > 0 ? 'manual' : 'pass';

    const renderSummaryCard = () => (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 flex-1">
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0",
              summaryStatus === 'fail' ? "bg-red-50 text-red-500" :
              summaryStatus === 'warning' ? "bg-yellow-50 text-yellow-500" :
              summaryStatus === 'manual' ? "bg-orange-50 text-orange-500" :
              "bg-green-50 text-green-500"
            )}>
              {summaryStatus === 'fail' ? <XCircle size={32} /> : 
               summaryStatus === 'warning' ? <AlertTriangle size={32} /> :
               summaryStatus === 'manual' ? <HelpCircle size={32} /> : 
               <CheckCircle2 size={32} />}
            </div>
            <div className="flex-1 max-w-3xl">
              <div className="flex items-center gap-4 mb-3">
                <h2 className={cn(
                  "text-xl font-bold",
                  summaryStatus === 'fail' ? "text-red-600" :
                  summaryStatus === 'warning' ? "text-yellow-600" :
                  summaryStatus === 'manual' ? "text-orange-600" :
                  "text-green-600"
                )}>
                  {summaryStatus === 'fail' ? '存在不符合项' : 
                   summaryStatus === 'warning' ? '存在警告项' :
                   summaryStatus === 'manual' ? '存在人工检查项' : 
                   '全部符合'}
                </h2>
                <div className="h-4 w-px bg-gray-200" />
                <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" /> {failCount}个不符合</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-500" /> {warningCount}个警告</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange-500" /> {manualCount}个人工检查</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" /> {passCount}个符合</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-gray-50/80 rounded-xl border border-gray-100 text-sm text-gray-600">
                <Info size={16} className="text-brand shrink-0" />
                <p>检查结果仅供参考，请以具体检查结果为准。人工检查项，请自己填写！</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 items-end shrink-0 ml-6">
            <div className="flex items-center bg-gray-100/50 rounded-lg p-1">
              <button 
                onClick={() => setViewMode('list')}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-bold transition-all",
                  viewMode === 'list' ? "bg-white text-brand shadow-sm" : "text-gray-500 hover:text-gray-700"
                )}
              >
                <LayoutList size={16} />
                列表视图
              </button>
              <button 
                onClick={() => setViewMode('file')}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-bold transition-all",
                  viewMode === 'file' ? "bg-white text-brand shadow-sm" : "text-gray-500 hover:text-gray-700"
                )}
              >
                <FileSearch size={16} />
                文件视图
              </button>
            </div>
            <Button variant="outline" className="flex items-center gap-2 w-full justify-center">
              <Download size={18} />
              导出报告
            </Button>
          </div>
        </div>
      </div>
    );

    if (viewMode === 'file') {
      return (
        <div className="space-y-6">
          {renderSummaryCard()}
          <div className="flex gap-6 flex-1 min-h-0">
          {/* Left: File Preview (60%) */}
          <div className="w-[60%] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* PDF Toolbar */}
            <div className="px-4 py-3 border-b border-gray-100 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-100">
                  <button className="p-1.5 hover:bg-white rounded text-gray-400 hover:text-gray-900 transition-all">
                    <ChevronLeft size={16} />
                  </button>
                  <div className="px-2 flex items-center gap-2">
                    <FileText size={14} className="text-brand" />
                    <span className="text-xs font-bold text-gray-700">资信标.pdf</span>
                  </div>
                  <button className="p-1.5 hover:bg-white rounded text-gray-400 hover:text-gray-900 transition-all">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-100">
                  <button className="p-1.5 hover:bg-white rounded text-gray-400"><ZoomOut size={16} /></button>
                  <span className="text-xs font-bold px-2 border-x border-gray-200">100%</span>
                  <button className="p-1.5 hover:bg-white rounded text-gray-400"><ZoomIn size={16} /></button>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-100">
                  <span className="text-xs text-gray-400">页码</span>
                  <input 
                    type="text" 
                    value={pdfPage} 
                    onChange={(e) => setPdfPage(parseInt(e.target.value) || 1)}
                    className="w-8 bg-transparent text-center text-xs font-bold text-gray-900 focus:outline-none" 
                  />
                  <span className="text-xs text-gray-400">/ 156</span>
                </div>
                <div className="h-4 w-px bg-gray-200 mx-1" />
                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><Search size={18} /></button>
                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><Printer size={18} /></button>
                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><Settings size={18} /></button>
              </div>
            </div>

            {/* PDF Content Area */}
            <div 
              ref={scrollContainerRef}
              className="flex-1 bg-gray-100/50 overflow-auto p-8 flex flex-col items-center gap-8"
            >
              {/* Page 1 */}
              <div className="w-full max-w-2xl bg-white shadow-lg h-[1000px] p-16 relative text-gray-800 font-serif shrink-0">
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                  <div className="text-[120px] font-bold text-gray-100 -rotate-45 select-none whitespace-nowrap">
                    投标文件 · 内部资料
                  </div>
                </div>

                {/* Highlight Overlay */}
                <div 
                  className="absolute left-0 w-full bg-brand/10 border-y-2 border-brand/30 animate-pulse pointer-events-none mix-blend-multiply z-10" 
                  style={getHighlightStyle(0)} 
                />
                
                {/* Document Header */}
                <div className="text-center mb-12 border-b-2 border-gray-800 pb-6 relative z-0">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-xs text-gray-500">项目编号：ZB-2023-001</span>
                    <span className="text-xs text-gray-500">正本</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4 tracking-wide">投标文件（资信标）</h2>
                  <p className="text-sm text-gray-600">
                    投标人：某建筑工程有限公司
                  </p>
                </div>

                {/* Document Body */}
                <div className="space-y-10 text-sm leading-relaxed relative z-0">
                  {/* Section 1 */}
                  <section>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-gray-800 block"></span>
                      一、 资质证明文件
                    </h3>
                    <div className="pl-4 space-y-6 text-justify">
                      <div>
                        <h4 className="font-bold mb-2">1. 营业执照</h4>
                        <p className="indent-8 text-gray-600">
                          我公司具有独立法人资格，现提供有效的营业执照副本复印件。统一社会信用代码：911100001234567890。
                        </p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2">2. 资质证书</h4>
                        <p className="indent-8 text-gray-600">
                          我公司具备建筑工程施工总承包二级资质，证书编号：D211123456，有效期至2023年12月31日。
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Section 2 */}
                  <section>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-gray-800 block"></span>
                      二、 类似工程业绩
                    </h3>
                    <div className="pl-4 space-y-3 text-justify">
                      <p className="indent-8">
                        我公司自2021年1月1日以来，完成过以下类似工程业绩：
                      </p>
                      <table className="w-full border-collapse border border-gray-400 text-xs mt-4">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-400 p-2 text-left">序号</th>
                            <th className="border border-gray-400 p-2 text-left">项目名称</th>
                            <th className="border border-gray-400 p-2 text-left">合同金额(万元)</th>
                            <th className="border border-gray-400 p-2 text-left">竣工日期</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-400 p-2 text-center">1</td>
                            <td className="border border-gray-400 p-2">某市体育馆建设项目</td>
                            <td className="border border-gray-400 p-2 text-right">6,200.00</td>
                            <td className="border border-gray-400 p-2 text-center">2022-05-15</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                {/* Footer */}
                <div className="absolute bottom-8 left-0 w-full flex justify-between px-16 text-xs text-gray-400 border-t border-gray-100 pt-4">
                  <span>某建筑工程有限公司</span>
                  <span>第 45 页 / 共 156 页</span>
                </div>
              </div>

              {/* Page 2 */}
              <div className="w-full max-w-2xl bg-white shadow-lg h-[1000px] p-16 relative text-gray-800 font-serif shrink-0">
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                  <div className="text-[120px] font-bold text-gray-100 -rotate-45 select-none whitespace-nowrap">
                    投标文件 · 内部资料
                  </div>
                </div>

                {/* Highlight Overlay */}
                <div 
                  className="absolute left-0 w-full bg-brand/10 border-y-2 border-brand/30 animate-pulse pointer-events-none mix-blend-multiply z-10" 
                  style={getHighlightStyle(1)} 
                />

                {/* Document Body */}
                <div className="space-y-10 text-sm leading-relaxed relative z-0">
                  {/* Section 3 */}
                  <section>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-gray-800 block"></span>
                      三、 拟派项目主要人员
                    </h3>
                    <div className="pl-4 space-y-6 text-justify">
                      <div>
                        <h4 className="font-bold mb-2">1. 项目经理</h4>
                        <p className="indent-8 text-gray-600">
                          拟派项目经理张三，具备一级注册建造师执业资格（证书编号：京1112021202212345），并持有有效的安全生产考核合格证书（B证）。
                        </p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2">2. 技术负责人</h4>
                        <p className="indent-8 text-gray-600">
                          拟派技术负责人李四，工程师职称（中级），从事建筑工程施工技术管理工作8年。
                        </p>
                      </div>
                    </div>
                  </section>
                  
                  {/* Section 4 */}
                  <section>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-gray-800 block"></span>
                      四、 财务状况及纳税证明
                    </h3>
                    <div className="pl-4 space-y-6 text-justify">
                      <div>
                        <h4 className="font-bold mb-2">1. 财务审计报告</h4>
                        <p className="indent-8 text-gray-600">
                          附2022年度经会计师事务所审计的财务报告复印件。报告显示，我公司2022年度资产负债率为55%，流动比率为1.5，财务状况良好。
                        </p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2">2. 社保及纳税证明</h4>
                        <p className="indent-8 text-gray-600">
                          附2023年10月、11月的社保缴纳证明，以及2023年10月、11月、12月的完税证明复印件。
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Footer */}
                <div className="absolute bottom-8 left-0 w-full flex justify-between px-16 text-xs text-gray-400 border-t border-gray-100 pt-4">
                  <span>某建筑工程有限公司</span>
                  <span>第 65 页 / 共 156 页</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Results List (40%) */}
          <div className="w-[40%] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500">检查结果 ({filteredCreditItems.length})</span>
              <div className="flex items-center gap-1">
                {[
                  { id: 'all', label: '全部' },
                  { id: 'fail', label: '不通过' },
                  { id: 'manual', label: '人工' }
                ].map(opt => (
                  <button 
                    key={opt.id}
                    onClick={() => setCreditFilter(opt.id as any)}
                    className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold border transition-all",
                      creditFilter === opt.id 
                        ? "bg-brand text-white border-brand" 
                        : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {filteredCreditItems.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => {
                    setPdfPage(parseInt(item.responseLocation.match(/P(\d+)/)?.[1] || '1'));
                    setActiveResultId(item.id);
                  }}
                  className={cn(
                    "p-6 rounded-xl border transition-all cursor-pointer group relative",
                    activeResultId === item.id ? "border-brand bg-brand/5" :
                    item.status === 'fail' ? "border-red-100 bg-red-50/10 hover:bg-red-50/30" : 
                    "border-gray-100 hover:border-brand/30 hover:bg-gray-50"
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-400">#{item.index}</span>
                      <div className={cn(
                        "flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border",
                        item.status === 'pass' ? "bg-green-50 text-green-700 border-green-100" :
                        item.status === 'fail' ? "bg-red-50 text-red-700 border-red-100" :
                        item.status === 'warning' ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                        item.status === 'skip' ? "bg-gray-50 text-gray-500 border-gray-100" :
                        "bg-orange-50 text-orange-700 border-orange-100"
                      )}>
                        {item.status === 'pass' ? '✓ 通过' : 
                         item.status === 'fail' ? '✗ 不通过' : 
                         item.status === 'warning' ? '⚠ 警告' :
                         item.status === 'skip' ? '⊘ 跳过' :
                         '○ 待人工'}
                      </div>
                    </div>
                    <button className="p-1 hover:bg-white rounded text-gray-400 opacity-0 group-hover:opacity-100 transition-all">
                      <ExternalLink size={14} />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase mb-2">要求描述</h4>
                      <p className="text-xs text-gray-900 leading-relaxed">{item.requirement}</p>
                      <div className="flex items-center gap-1 mt-2 text-[10px] text-brand font-medium">
                        <FileSearch size={10} />
                        <span>{item.requirementLocation}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase mb-2">投标响应</h4>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">{item.response}</p>
                      <div className="flex items-center gap-1 mt-2 text-[10px] text-brand font-medium">
                        <FileSearch size={10} />
                        <span>{item.responseLocation}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100/50">
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase mb-2">结果说明</h4>
                      <p className="text-xs text-gray-500 leading-relaxed italic">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {renderSummaryCard()}

        {/* 检查结果列表 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between shrink-0">
            <h3 className="text-base font-bold text-gray-900">详细检查清单</h3>
            <div className="flex items-center gap-2">
              {[
                { id: 'all', label: '全部', color: 'gray' },
                { id: 'fail', label: '不通过', color: 'red' },
                { id: 'warning', label: '警告', color: 'yellow' },
                { id: 'manual', label: '人工', color: 'orange' },
                { id: 'pass', label: '通过', color: 'green' }
              ].map(opt => (
                <button 
                  key={opt.id}
                  onClick={() => setCreditFilter(opt.id as any)}
                  className={cn(
                    "px-2 py-1 rounded text-[10px] font-bold border transition-all",
                    creditFilter === opt.id 
                      ? (opt.color === 'gray' ? "bg-gray-900 text-white border-gray-900" : 
                         opt.color === 'red' ? "bg-red-600 text-white border-red-600" :
                         opt.color === 'yellow' ? "bg-yellow-600 text-white border-yellow-600" :
                         opt.color === 'orange' ? "bg-orange-600 text-white border-orange-600" :
                         "bg-green-600 text-white border-green-600")
                      : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider w-20">序号</th>
                  <th className="px-6 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider w-32">检查结果</th>
                  <th className="px-6 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider w-1/4">要求描述</th>
                  <th className="px-6 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider w-1/4">投标响应</th>
                  <th className="px-6 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider">结果说明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCreditItems.map((item) => (
                  <React.Fragment key={item.id}>
                    <tr className={cn(
                      "group transition-colors border-b border-gray-50 last:border-0",
                      item.status === 'fail' ? "hover:bg-red-50/30" : "hover:bg-gray-50"
                    )}>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-2">
                          {item.subItems && (
                            <button 
                              onClick={() => toggleExpand(item.id)}
                              className="p-1 hover:bg-gray-200 rounded transition-colors text-gray-400"
                            >
                              {expandedItems.has(item.id) ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          )}
                          <span className="text-sm font-medium text-gray-900">{item.index}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold border",
                          item.status === 'pass' ? "bg-green-50 text-green-700 border-green-100" :
                          item.status === 'fail' ? "bg-red-50 text-red-700 border-red-100" :
                          item.status === 'warning' ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                          item.status === 'skip' ? "bg-gray-50 text-gray-500 border-gray-100" :
                          "bg-orange-50 text-orange-700 border-orange-100"
                        )}>
                          {item.status === 'pass' ? <CheckCircle2 size={12} /> : 
                           item.status === 'fail' ? <XCircle size={12} /> : 
                           item.status === 'warning' ? <AlertTriangle size={12} /> :
                           item.status === 'skip' ? <XCircle size={12} className="opacity-30" /> :
                           <HelpCircle size={12} />}
                          {item.status === 'pass' ? '通过' : 
                           item.status === 'fail' ? '不通过' : 
                           item.status === 'warning' ? '警告' :
                           item.status === 'skip' ? '跳过' :
                           '待人工填写'}
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="space-y-1.5">
                          <p className="text-sm text-gray-900 leading-relaxed font-medium">{item.requirement}</p>
                          <div className="flex items-center gap-1 text-[10px] text-gray-400">
                            <FileSearch size={10} />
                            <span>{item.requirementLocation}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="space-y-1.5">
                          <p className="text-sm text-gray-600 leading-relaxed">{item.response}</p>
                          <div className="flex items-center gap-1 text-[10px] text-gray-400">
                            <FileSearch size={10} />
                            <span>{item.responseLocation}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <p className="text-sm text-gray-500 leading-relaxed">{item.explanation}</p>
                      </td>
                    </tr>
                    {item.subItems && expandedItems.has(item.id) && item.subItems.map(sub => (
                      <tr key={sub.id} className="bg-gray-50/30 border-l-4 border-brand/20">
                        <td className="px-6 py-3 pl-12 text-sm text-gray-500 font-medium">{sub.index}</td>
                        <td className="px-6 py-3">
                          <div className={cn(
                            "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border",
                            sub.status === 'pass' ? "bg-green-50 text-green-700 border-green-100" :
                            sub.status === 'fail' ? "bg-red-50 text-red-700 border-red-100" :
                            sub.status === 'warning' ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                            sub.status === 'skip' ? "bg-gray-50 text-gray-500 border-gray-100" :
                            "bg-orange-50 text-orange-700 border-orange-100"
                          )}>
                            {sub.status === 'pass' ? '通过' : 
                             sub.status === 'fail' ? '不通过' : 
                             sub.status === 'warning' ? '警告' :
                             sub.status === 'skip' ? '跳过' :
                             '待人工'}
                          </div>
                        </td>
                        <td className="px-6 py-3">
                          <p className="text-xs text-gray-600">{sub.requirement}</p>
                        </td>
                        <td className="px-6 py-3">
                          <p className="text-xs text-gray-500">{sub.response}</p>
                        </td>
                        <td className="px-6 py-3">
                          <p className="text-xs text-gray-400 italic">{sub.explanation}</p>
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Header & Steps */}
      <div className="px-6 h-[88px] shrink-0 flex items-center">
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between relative">
          <div className="flex items-center gap-4 w-[30%]">
            <button 
              onClick={() => navigate(`/projects/${id}`)} 
              className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500 shrink-0"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-lg font-bold text-gray-900 line-clamp-2" title={project?.name || '未知项目'}>
              {project?.name || '未知项目'}
            </h1>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 w-[400px]">
            <CheckSteps 
              currentStep={3} 
              isCurrentStepCompleted={true}
              className="mb-0 py-0 shadow-none border-none bg-transparent" 
            />
          </div>

          <div className="flex items-center gap-3 w-[30%] justify-end">
            <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 p-1 shadow-sm">
              <button 
                onClick={() => setSearchParams({ type: 'credit' })}
                className={cn(
                  "px-4 py-1.5 rounded-md text-sm font-bold transition-all",
                  checkType === 'credit' ? "bg-brand text-white shadow-sm" : "text-gray-500 hover:text-gray-900"
                )}
              >
                资信标
              </button>
              <button 
                onClick={() => setSearchParams({ type: 'technical' })}
                className={cn(
                  "px-4 py-1.5 rounded-md text-sm font-bold transition-all",
                  checkType === 'technical' ? "bg-brand text-white shadow-sm" : "text-gray-500 hover:text-gray-900"
                )}
              >
                技术标
              </button>
              <button 
                onClick={() => setSearchParams({ type: 'economic' })}
                className={cn(
                  "px-4 py-1.5 rounded-md text-sm font-bold transition-all",
                  checkType === 'economic' ? "bg-brand text-white shadow-sm" : "text-gray-500 hover:text-gray-900"
                )}
              >
                经济标
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-[1400px] w-full mx-auto space-y-6">
          {/* File Switcher Bar - Consistent with CheckpointsPage height */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-3 shrink-0 overflow-x-auto no-scrollbar">
            <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0 border-r border-gray-100 mr-1">
              检查对象 ({filteredFiles.length})
            </div>
            <div className="flex items-center gap-3">
              {filteredFiles.length > 0 ? filteredFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  title={file.name}
                  className={cn(
                    "flex flex-col items-start gap-1.5 p-2.5 rounded-xl text-sm font-bold transition-all border w-[160px] h-[72px] group relative overflow-hidden",
                    activeFileId === file.id 
                      ? "bg-brand/5 border-brand text-brand shadow-sm" 
                      : "bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  )}
                >
                  <div className="flex items-center gap-2 w-full">
                    <FileText size={14} className={activeFileId === file.id ? "text-brand" : "text-gray-400"} />
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ml-auto",
                      activeFileId === file.id ? "bg-brand text-white" : "bg-gray-200 text-gray-500"
                    )}>
                      {file.score}分
                    </span>
                  </div>
                  <span className="flex-1 line-clamp-2 text-left text-[11px] leading-tight w-full font-medium">
                    {file.name}
                  </span>
                </button>
              )) : (
                <div className="px-3 py-2 text-xs text-gray-400 italic">暂无该类别的检测对象</div>
              )}
            </div>
          </div>

          {checkType === 'credit' && renderCreditView()}
          {checkType === 'technical' && renderTechnicalView()}
          {checkType === 'economic' && (
            <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm border border-gray-200 p-12 h-full">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <BarChart2 size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">经济标检查功能开发中</h3>
              <p className="text-gray-500 text-center max-w-md">
                我们正在努力开发经济标的智能检查功能，包括工程量清单核对、综合单价分析、不平衡报价识别等，敬请期待。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
