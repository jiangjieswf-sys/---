import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { 
  ArrowLeft, CheckCircle2, 
  ShieldAlert, Search, 
  FileCheck, BookOpen, FileSearch,
  Cpu, FileText
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { motion, AnimatePresence } from 'motion/react';
import { CheckSteps } from '../components/Check/CheckSteps';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CheckStatus = 'phase1' | 'phase2' | 'phase3' | 'completed' | 'error';

interface ProgressPhase {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

const TECHNICAL_PHASES: ProgressPhase[] = [
  { 
    id: 'phase1', 
    label: '智能解析', 
    description: '深度解析招标文件结构与关键要素',
    icon: <Search size={18} />
  },
  { 
    id: 'phase2', 
    label: '规则匹配', 
    description: '基于响应标准进行全量响应点匹配',
    icon: <Cpu size={18} />
  },
  { 
    id: 'phase3', 
    label: '报告生成', 
    description: '汇总分析结果并生成风险评估报告',
    icon: <FileCheck size={18} />
  }
];

const CREDIT_PHASES: ProgressPhase[] = [
  { 
    id: 'phase1', 
    label: '要素提取', 
    description: '提取招标文件中的资信响应标准',
    icon: <BookOpen size={18} />
  },
  { 
    id: 'phase2', 
    label: '资质核验', 
    description: '交叉比对投标文件中的资质证明材料',
    icon: <FileSearch size={18} />
  },
  { 
    id: 'phase3', 
    label: '结果汇总', 
    description: '计算资信匹配度并生成合规性报告',
    icon: <FileCheck size={18} />
  }
];

interface FileProgress {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'pending' | 'processing' | 'completed';
}

export const CheckProgressPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { projects } = useStore();
  const project = projects.find(p => p.id === id);

  const checkType = searchParams.get('type') || 'credit';
  const stage = searchParams.get('stage') || 'checking'; // 'parsing' or 'checking'
  const isCredit = checkType === 'credit';

  const [files, setFiles] = useState<FileProgress[]>([]);

  useEffect(() => {
    // Initialize files based on check type
    const mockFiles: FileProgress[] = stage === 'parsing' 
      ? [{ id: 'f1', name: '招标文件.pdf', size: '15.4 MB', progress: 0, status: 'pending' }]
      : isCredit 
        ? [{ id: 'f4', name: '资信证明-中建八局.pdf', size: '8.2 MB', progress: 0, status: 'pending' }]
        : [
            { id: 'f1', name: '投标文件-技术标-中建八局.pdf', size: '12.5 MB', progress: 0, status: 'pending' },
            { id: 'f2', name: '投标文件-技术标-上海建工.pdf', size: '14.2 MB', progress: 0, status: 'pending' },
            { id: 'f3', name: '投标文件-技术标-江苏建工.pdf', size: '11.8 MB', progress: 0, status: 'pending' },
          ];
    setFiles(mockFiles);
  }, [isCredit, stage]);

  const phases = useMemo(() => {
    if (stage === 'parsing') {
      return [
        { id: 'phase1', label: '文件读取', description: '加载并解析PDF文件流', icon: <Search size={18} /> },
        { id: 'phase2', label: '结构识别', description: '识别文档目录与章节层级', icon: <BookOpen size={18} /> },
        { id: 'phase3', label: '关键点提取', description: '提取响应相关的关键信息点', icon: <FileSearch size={18} /> }
      ];
    }
    return isCredit ? CREDIT_PHASES : TECHNICAL_PHASES;
  }, [isCredit, stage]);

  const [status, setStatus] = useState<CheckStatus>('phase1');
  const [overallProgress, setOverallProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    setLogs(prev => [...prev, { id: Math.random().toString(36).substr(2, 9), timestamp: timeString, message, type }]);
  };

  useEffect(() => {
    if (files.length === 0) return;

    // Initial log
    addLog('系统初始化完成，准备开始检查任务...', 'info');

    // Mock progress simulation for multiple files
    let currentFileIdx = 0;
    
    const simulateFile = (idx: number) => {
      if (idx >= files.length) {
        setOverallProgress(100);
        setStatus('completed');
        addLog('所有文件检查任务已完成！', 'success');
        
        setTimeout(() => {
          if (stage === 'parsing') {
            navigate(`/projects/${id}/checkpoints?type=${checkType}`);
          } else {
            navigate(`/projects/${id}/check-result?type=${checkType}`);
          }
        }, 2000);
        return;
      }

      const file = files[idx];
      addLog(`开始处理文件: ${file.name}...`, 'info');
      
      setFiles(prev => prev.map((f, i) => i === idx ? { ...f, status: 'processing' } : f));

      // Phase 1
      setTimeout(() => {
        setStatus('phase1');
        setFiles(prev => prev.map((f, i) => i === idx ? { ...f, progress: 33 } : f));
        addLog(`[${file.name}] 正在解析文本层...`, 'info');
      }, 500);

      // Phase 2
      setTimeout(() => {
        setStatus('phase2');
        setFiles(prev => prev.map((f, i) => i === idx ? { ...f, progress: 66 } : f));
        addLog(`[${file.name}] 正在进行规则匹配...`, 'info');
      }, 2000);

      // Phase 3
      setTimeout(() => {
        setStatus('phase3');
        setFiles(prev => prev.map((f, i) => i === idx ? { ...f, progress: 100, status: 'completed' } : f));
        addLog(`[${file.name}] 报告生成完成`, 'success');
        
        // Update overall progress
        setOverallProgress(Math.round(((idx + 1) / files.length) * 100));
        
        // Next file
        simulateFile(idx + 1);
      }, 3500);
    };

    simulateFile(0);

  }, [id, checkType, stage, navigate, files.length]);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8">
        <ShieldAlert size={48} className="text-red-500 mb-4" />
        <p className="text-lg font-medium text-gray-900">项目不存在</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate('/')}>返回首页</Button>
      </div>
    );
  }

  const currentPhaseIndex = status === 'completed' ? 3 : phases.findIndex(p => p.id === status);
  const currentLogs = logs.slice(-3); // Show last 3 logs

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      {/* Top Header & Steps */}
      <div className="px-6 py-4 shrink-0 border-b border-gray-100 bg-white z-10 relative">
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between relative">
          <div className="flex items-center gap-4 w-[30%]">
            <button 
              onClick={() => navigate(`/projects/${id}`)} 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 shrink-0"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-bold text-gray-900 line-clamp-1" title={project?.name || '未知项目'}>
              {project?.name || '未知项目'}
            </h1>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px]">
            <CheckSteps 
              currentStep={stage === 'parsing' ? 1 : 3} 
              className="mb-0 py-0 shadow-none border-none bg-transparent" 
            />
          </div>

          <div className="flex items-center gap-3 w-[30%] justify-end">
            {/* Right actions if any */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden p-6 flex flex-col">
        <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col min-h-0 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Left Column: Immersive Scanning Area */}
        <div className="lg:col-span-6 flex flex-col h-full">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center h-full relative overflow-hidden">
            
            {/* PDF Icon with Scanning Animation */}
            <div className="relative w-32 h-40 mb-12">
              {/* PDF Base Icon */}
              <div className="absolute inset-0 bg-blue-50/80 rounded-xl border-2 border-blue-100 flex flex-col items-center justify-center overflow-hidden shadow-sm">
                <div className="w-14 h-16 bg-white rounded border border-blue-100 shadow-sm flex flex-col items-center justify-center mb-3">
                   <span className="text-blue-600 font-bold text-xl">PDF</span>
                </div>
                <div className="w-20 h-1.5 bg-blue-200/60 rounded-full mb-2"></div>
                <div className="w-16 h-1.5 bg-blue-200/60 rounded-full mb-2"></div>
                <div className="w-20 h-1.5 bg-blue-200/60 rounded-full"></div>
              </div>
              
              {/* Scanning Light Band */}
              {status !== 'completed' && (
                <motion.div 
                  className="absolute left-[-30%] right-[-30%] h-0.5 bg-brand shadow-[0_0_12px_rgba(59,130,246,0.9)] z-10"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand/20 to-transparent"></div>
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand/20 to-transparent"></div>
                </motion.div>
              )}
            </div>

            {/* File Info & Multi-file Queue */}
            <div className="text-center z-10 w-full max-w-md">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {files.find(f => f.status === 'processing')?.name || '检查完成'}
                </h3>
                <p className="text-sm text-gray-500">
                  {status === 'completed' ? '所有任务已处理完毕' : `正在处理第 ${files.filter(f => f.status === 'completed').length + 1} / ${files.length} 份文件`}
                </p>
              </div>

              {/* Multi-file Progress Dots/Mini-cards */}
              <div className="flex justify-center gap-2 mb-8">
                {files.map((file, idx) => (
                  <div 
                    key={file.id}
                    className={cn(
                      "w-12 h-1.5 rounded-full transition-all duration-500",
                      file.status === 'completed' ? "bg-green-500" : 
                      file.status === 'processing' ? "bg-brand animate-pulse" : "bg-gray-200"
                    )}
                  />
                ))}
              </div>
              
              <div className="flex flex-col items-center justify-center gap-3">
                <span className="text-sm font-medium text-gray-600">
                  {status === 'completed' ? '检查任务已全部完成' : '智能多维度核验中...'}
                </span>
                {status !== 'completed' && (
                  <div className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Global Progress & Timeline */}
        <div className="lg:col-span-6 flex flex-col h-full">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 h-full flex flex-col">
            
            {/* Global Progress Top */}
            <div className="mb-12">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <div className="text-5xl font-light text-gray-800 font-mono">
                    {overallProgress}%
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">总体检查进度</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-gray-900">
                    {files.filter(f => f.status === 'completed').length} / {files.length}
                  </div>
                  <p className="text-[10px] text-gray-400 font-medium">文件处理完成</p>
                </div>
              </div>
              <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Vertical Steps */}
            <div className="relative pl-2 space-y-10 flex-1">
              {/* Vertical Line */}
              <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gray-100" />

              {phases.map((phase, index) => {
                const isCompleted = index < currentPhaseIndex || status === 'completed';
                const isCurrent = index === currentPhaseIndex && status !== 'completed';
                const isPending = index > currentPhaseIndex && status !== 'completed';

                return (
                  <div key={phase.id} className="relative flex gap-5 group">
                    {/* Icon/Dot */}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white ${
                      isCompleted ? 'text-green-500' :
                      isCurrent ? 'text-brand' :
                      'text-gray-300'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 size={26} className="bg-white" />
                      ) : isCurrent ? (
                        <div className="w-5 h-5 rounded-full border-2 border-brand border-t-transparent animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
                      )}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 pt-1 ${
                      isPending ? 'opacity-40' : 'opacity-100'
                    }`}>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className={`text-base font-bold ${
                          isCurrent ? 'text-gray-900' : 
                          isCompleted ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {phase.label}
                          {isCurrent && <span className="ml-2 text-sm font-normal text-gray-500">(处理中...)</span>}
                        </h4>
                      </div>
                      
                      {isCompleted && (
                        <p className="text-sm text-gray-500 mt-1">
                          已完成
                        </p>
                      )}
                      
                      {/* Sub-steps visual (only for current) */}
                      {isCurrent && (
                        <div className="mt-3 space-y-2">
                          <AnimatePresence mode="popLayout">
                            {currentLogs.map((log) => (
                              <motion.div 
                                key={log.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-center gap-2 text-sm text-gray-600"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-brand/60 shrink-0" />
                                <span className="truncate">{log.message}</span>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

