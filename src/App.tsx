import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  ChevronRight, 
  ChevronLeft, 
  Menu, 
  BookOpen, 
  CheckSquare, 
  AlertOctagon, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Lock, 
  Copy, 
  ExternalLink,
  Award,
  Video,
  PhoneCall,
  UserCheck,
  Send,
  MoreVertical,
  Check,
  X,
  PlusSquare,
  RefreshCw,
  EyeOff,
  UserX,
  Moon,
  Sun,
  Mail,
  Smartphone,
  MessageCircle
} from 'lucide-react';
import { 
  CHAPTERS, 
  INITIAL_CHECKLIST, 
  QUIZ_QUESTIONS, 
  SIMULATED_SCENARIOS,
  CHAPTERS_PIX,
  INITIAL_CHECKLIST_PIX,
  QUIZ_QUESTIONS_PIX,
  SIMULATED_SCENARIOS_PIX,
  CHAPTERS_PHISHING,
  INITIAL_CHECKLIST_PHISHING,
  QUIZ_QUESTIONS_PHISHING,
  SIMULATED_SCENARIOS_PHISHING,
  CHAPTERS_PRIVACY,
  INITIAL_CHECKLIST_PRIVACY,
  QUIZ_QUESTIONS_PRIVACY
} from './data';
import { SecurityScoreItem } from './types';

// Modular chapter content imports
import { ChapterZero } from './components/ChapterZero';
import { ChapterOne } from './components/ChapterOne';
import { ChapterTwo } from './components/ChapterTwo';
import { ChapterThree } from './components/ChapterThree';
import { ChapterFour, ChapterFive, ChapterSix, ChapterSeven, ChapterEight } from './components/ChaptersRest';

// Pix channel content imports
import { PixIntro, ChapterOnePix, ChapterTwoPix, ChapterThreePix, ChapterFourPix, ChapterFivePix, ChapterSixPix, ChapterSevenPix, ChapterEightPix, ChapterNinePix, ChapterTenPix, ChapterElevenPix } from './components/PixChapters';
import { Vitrine } from './components/Vitrine';
import { CoursePreview } from './components/CoursePreview';
import { Onboarding } from './components/Onboarding';
import { SearchBar } from './components/SearchBar';
import { ModuleChecklist } from './components/ModuleChecklist';
import { ModuleSummary } from './components/ModuleSummary';
import { ModuleFAQ } from './components/ModuleFAQ';
import { CertificateModal } from './components/CertificateModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfUse } from './components/TermsOfUse';
import { ALL_COURSES, Course } from './data';
import { 
  PhishingIntro, 
  ChapterOnePhishing, 
  ChapterTwoPhishing, 
  ChapterThreePhishing, 
  ChapterFourPhishing, 
  ChapterFivePhishing,
  ChapterSixPhishing,
  ChapterSevenPhishing,
  ChapterEightPhishing,
  ChapterNinePhishing,
  OfficialSitesReference,
  EndingGancho2026,
  FinalPagePhishing
} from './components/PhishingChapters';

// Privacy channel content imports
import { PrivacyIntro, ChapterOnePrivacy, ChapterTwoPrivacy, ChapterThreePrivacy, ChapterFourPrivacy, ChapterFivePrivacy, ChapterSixPrivacy, ChapterSevenPrivacy, ChapterEightPrivacy, ChapterNinePrivacy, MegaChecklistPrivacy, MegaConclusionPrivacy, FinalSummaryPrivacy } from './components/PrivacyChapters';

// AI Box content imports
import { AIIntro, ChapterOneAI, ChapterTwoAI, ChapterThreeAI, ChapterFourAI, ChapterFiveAI, ChapterSixAI, ChapterSevenAI, ChapterEightAI, ChapterNineAI, ChapterTenAI, MegaChecklistAI, EmotionalSectionAI, FutureSectionAI, FinalSummaryAI } from './components/AIChapters';
import { 
  EmergencyIntro, 
  EmergencyPanel, 
  ProtocoloA, 
  ProtocoloB, 
  ProtocoloC, 
  ProtocoloD, 
  ProtocoloE, 
  ProtocoloF, 
  ProtocoloG,
  ReunirProvas,
  ModelosAvisos,
  ContatosUteis,
  MegaChecklist,
  SeusDireitos,
  SecaoEmocional,
  PaginaFinal
} from './components/EmergencyChapters';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem('onboarding_seen') !== 'true';
    } catch {
      return true;
    }
  });

  // Topic Selector State
  const [activeTopic, setActiveTopic] = useState<'whatsapp' | 'pix' | 'phishing' | 'privacy'>(() => {
    try {
      const saved = localStorage.getItem('saved_active_topic');
      return (saved as 'whatsapp' | 'pix' | 'phishing' | 'privacy') || 'whatsapp';
    } catch {
      return 'whatsapp';
    }
  });
  
  const [activeCourse, setActiveCourse] = useState<Course | null>(() => {
    try {
      const savedId = localStorage.getItem('saved_active_course_id');
      if (savedId) {
        return ALL_COURSES.find(c => c.id === Number(savedId)) || null;
      }
      return null;
    } catch {
      return null;
    }
  });

  const [activeModuleId, setActiveModuleId] = useState<number | null>(() => {
    try {
      const savedId = localStorage.getItem('saved_active_module_id');
      return savedId && savedId !== 'null' ? Number(savedId) : null;
    } catch {
      return null;
    }
  });

  // Usability & Accessibility States
  const [fontSizeScale, setFontSizeScale] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('font_size_scale');
      return saved ? Number(saved) : 1;
    } catch {
      return 1;
    }
  });

  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [hasPractice, setHasPractice] = useState(false);
  const [practiceContent, setPracticeContent] = useState<string[]>([]);
  const moduleContentRef = useRef<HTMLDivElement>(null);

  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [showTipCard, setShowTipCard] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tip_card_seen') !== 'true';
    } catch {
      return true;
    }
  });

  // TTS States
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioRate, setAudioRate] = useState(0.9);
  const [currentBlockIndex, setCurrentBlockIndex] = useState(-1);
  const [readingFinished, setReadingFinished] = useState(false);
  const readableBlocksRef = useRef<HTMLElement[]>([]);

  const stopReading = () => {
    window.speechSynthesis.cancel();
    setIsReading(false);
    setIsPaused(false);
    setCurrentBlockIndex(-1);
    readableBlocksRef.current.forEach(el => el.classList.remove('bg-yellow-200', 'text-yellow-900'));
  };

  const readBlock = (index: number, rate = audioRate) => {
    if (index >= readableBlocksRef.current.length) {
      setReadingFinished(true);
      stopReading();
      return;
    }
    
    // Clear previous highlight
    readableBlocksRef.current.forEach(el => el.classList.remove('bg-yellow-200', 'text-yellow-900', 'transition-colors', 'duration-300'));
    
    setCurrentBlockIndex(index);
    const el = readableBlocksRef.current[index];
    el.classList.add('bg-yellow-200', 'text-yellow-900', 'transition-colors', 'duration-300');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(el.textContent || '');
    utterance.lang = 'pt-BR';
    utterance.rate = rate;
    
    utterance.onend = () => {
      // Small timeout to allow state updates cleanly
      setTimeout(() => {
        if (isReading && !isPaused) {
          readBlock(index + 1, rate);
        }
      }, 100);
    };

    utterance.onerror = (e) => {
      if (e.error !== 'canceled') {
        console.error("Speech error", e);
        stopReading();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleReading = () => {
    if (isReading) {
      if (isPaused) {
        setIsPaused(false);
        readBlock(currentBlockIndex, audioRate);
      } else {
        setIsPaused(true);
        window.speechSynthesis.cancel();
      }
    } else {
      // Start reading
      if (moduleContentRef.current) {
        readableBlocksRef.current = Array.from(moduleContentRef.current.querySelectorAll('p, h1, h2, h3, h4, h5, li')).filter((el: any) => {
          // ignore hidden elements if possible, simple heuristic
          const parentMode = el.closest('.hide-practice-markers');
          if (parentMode && el.closest('.practice-marker')) return false;
          return (el.textContent || '').trim().length > 0;
        }) as HTMLElement[];
      }
      setIsReading(true);
      setIsPaused(false);
      setReadingFinished(false);
      readBlock(0, audioRate);
    }
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    // Auto stop reading when module changes
    stopReading();
    setReadingFinished(false);
  }, [activeModuleId]);

  const changeAudioRate = (newRate: number) => {
    setAudioRate(newRate);
    if (isReading && !isPaused && currentBlockIndex >= 0) {
      readBlock(currentBlockIndex, newRate);
    }
  };

  const skipAudio = (delta: number) => {
    if (!isReading) return;
    const newIdx = Math.max(0, Math.min(readableBlocksRef.current.length - 1, currentBlockIndex + delta));
    setIsPaused(false);
    readBlock(newIdx, audioRate);
  };

  const [moduleLockToast, setModuleLockToast] = useState<string | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState<boolean>(false);
  const [completedCourses, setCompletedCourses] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('school_completed_courses');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('school_completed_modules');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [courseRatings, setCourseRatings] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('school_course_ratings');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [purchasedCourseIds, setPurchasedCourseIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('school_purchased_courses');
      return saved ? JSON.parse(saved) : [1]; // course 1 remains available and purchased/unlocked by default
    } catch {
      return [1];
    }
  });

  useEffect(() => {
    const handleUpdate = () => {
      try {
        const saved = localStorage.getItem('school_purchased_courses');
        if (saved) {
          setPurchasedCourseIds(JSON.parse(saved));
        }
      } catch {}
    };
    window.addEventListener('courses_updated', handleUpdate);
    return () => window.removeEventListener('courses_updated', handleUpdate);
  }, []);

  // Navigation State
  const [activeTab, setActiveTab] = useState<'inicio' | 'capitulos' | 'checklist' | 'emergencia' | 'quiz' | 'privacidade' | 'termos'>(() => {
    try {
      const saved = localStorage.getItem('saved_active_tab');
      return (saved as 'inicio' | 'capitulos' | 'checklist' | 'emergencia' | 'quiz' | 'privacidade' | 'termos') || 'inicio';
    } catch {
      return 'inicio';
    }
  });
  const [currentChapterId, setCurrentChapterId] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userName, setUserName] = useState<string>(() => {
    try {
      return localStorage.getItem('school_user_name') || '';
    } catch {
      return '';
    }
  });

  // Soft keyboard detection state
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleFocusChange = () => {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
        setIsKeyboardOpen(true);
      } else {
        setIsKeyboardOpen(false);
      }
    };

    const handleResize = () => {
      const diff = window.screen.height - window.innerHeight;
      if (diff > 180) {
        setIsKeyboardOpen(true);
      } else {
        const activeEl = document.activeElement;
        if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
          setIsKeyboardOpen(true);
        } else {
          setIsKeyboardOpen(false);
        }
      }
    };

    document.addEventListener('focusin', handleFocusChange);
    document.addEventListener('focusout', handleFocusChange);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('focusin', handleFocusChange);
      document.removeEventListener('focusout', handleFocusChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('school_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('school_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('school_theme', 'light');
    }
  }, [darkMode]);

  const handleCourseCompletion = (courseId: number) => {
    try {
      const newCompletions = { ...completedCourses, [courseId]: true };
      setCompletedCourses(newCompletions);
      localStorage.setItem('school_completed_courses', JSON.stringify(newCompletions));
      setShowCertificateModal(true);
    } catch (e) {
      console.warn("Could not save course completion status", e);
    }
  };

  const handleAdvanceModule = () => {
    if (activeCourse && activeModuleId) {
      const key = `${activeCourse.id}_${activeModuleId}`;
      const newCompletedModules = { ...completedModules, [key]: true };
      setCompletedModules(newCompletedModules);
      try {
        localStorage.setItem('school_completed_modules', JSON.stringify(newCompletedModules));
      } catch (e) {
        console.warn("Could not save module progress", e);
      }

      if (activeModuleId === activeCourse.modules.length) {
        handleCourseCompletion(activeCourse.id);
      } else {
        setActiveModuleId(activeModuleId + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };
  
  // E-book Reading State (WhatsApp)
  const [readingProgress, setReadingProgress] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ebook_reading_progress');
      return saved ? JSON.parse(saved) : { 0: true };
    } catch {
      return { 0: true };
    }
  });

  // E-book Reading State (Pix)
  const [readingProgressPix, setReadingProgressPix] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ebook_reading_progress_pix');
      return saved ? JSON.parse(saved) : { 0: true };
    } catch {
      return { 0: true };
    }
  });

  // E-book Reading State (Phishing)
  const [readingProgressPhishing, setReadingProgressPhishing] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ebook_reading_progress_phishing');
      return saved ? JSON.parse(saved) : { 0: true };
    } catch {
      return { 0: true };
    }
  });

  // E-book Reading State (Privacy)
  const [readingProgressPrivacy, setReadingProgressPrivacy] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ebook_reading_progress_privacy');
      return saved ? JSON.parse(saved) : { 0: true };
    } catch {
      return { 0: true };
    }
  });

  // Security Checklist State (WhatsApp)
  const [checklist, setChecklist] = useState<SecurityScoreItem[]>(() => {
    try {
      const saved = localStorage.getItem('ebook_security_checklist');
      return saved ? JSON.parse(saved) : INITIAL_CHECKLIST;
    } catch {
      return INITIAL_CHECKLIST;
    }
  });

  // Security Checklist State (Pix)
  const [checklistPix, setChecklistPix] = useState<SecurityScoreItem[]>(() => {
    try {
      const saved = localStorage.getItem('ebook_security_checklist_pix');
      return saved ? JSON.parse(saved) : INITIAL_CHECKLIST_PIX;
    } catch {
      return INITIAL_CHECKLIST_PIX;
    }
  });

  // Security Checklist State (Phishing)
  const [checklistPhishing, setChecklistPhishing] = useState<SecurityScoreItem[]>(() => {
    try {
      const saved = localStorage.getItem('ebook_security_checklist_phishing');
      return saved ? JSON.parse(saved) : INITIAL_CHECKLIST_PHISHING;
    } catch {
      return INITIAL_CHECKLIST_PHISHING;
    }
  });

  // Security Checklist State (Privacy)
  const [checklistPrivacy, setChecklistPrivacy] = useState<SecurityScoreItem[]>(() => {
    try {
      const saved = localStorage.getItem('ebook_security_checklist_privacy');
      return saved ? JSON.parse(saved) : INITIAL_CHECKLIST_PRIVACY;
    } catch {
      return INITIAL_CHECKLIST_PRIVACY;
    }
  });

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedState, setSelectedState] = useState('SP');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Simulated Chat Interactions
  const [simulatedChatTapHelp, setSimulatedChatTapHelp] = useState<string | null>(null);
  
  // Custom tabs for chapter conversations (WhatsApp)
  const [activeC1Sub, setActiveC1Sub] = useState<'c11' | 'c12'>('c11');
  const [activeC2Sub, setActiveC2Sub] = useState<'c21' | 'c22'>('c21');
  const [activeC3Sub, setActiveC3Sub] = useState<'c31' | 'c32'>('c31');

  // Custom tabs for chapter conversations (Pix)
  const [activeC1PixSub, setActiveC1PixSub] = useState<'c21_pix' | 'c12_pix' | 'c11_pix'>('c11_pix');
  const [activeC2PixSub, setActiveC2PixSub] = useState<'c21_pix' | 'c22_pix' | 'c11_pix'>('c21_pix');
  const [activeC3PixSub, setActiveC3PixSub] = useState<'c31_pix' | 'c32_pix'>('c31_pix');
  const [activeC4PixSub, setActiveC4PixSub] = useState<'c41_pix' | 'c42_pix'>('c41_pix');
  const [activeC5PixSub, setActiveC5PixSub] = useState<'c51_pix' | 'c52_pix'>('c51_pix');
  const [activeC6PixSub, setActiveC6PixSub] = useState<'c61_pix' | 'c62_pix'>('c61_pix');
  const [activeC7PixSub, setActiveC7PixSub] = useState<'c71_pix' | 'c72_pix'>('c71_pix');
  const [activeC8PixSub, setActiveC8PixSub] = useState<'c81_pix' | 'c82_pix'>('c81_pix');
  const [activeC9PixSub, setActiveC9PixSub] = useState<'c91_pix' | 'c92_pix'>('c91_pix');
  const [activeC10PixSub, setActiveC10PixSub] = useState<'c101_pix' | 'c102_pix'>('c101_pix');

  // Custom tabs for chapter conversations (Phishing)
  const [activeC1PhishingSub, setActiveC1PhishingSub] = useState<'c11_phish' | 'c12_phish'>('c11_phish');
  const [activeC2PhishingSub, setActiveC2PhishingSub] = useState<'c21_phish' | 'c22_phish'>('c21_phish');
  const [activeC3PhishingSub, setActiveC3PhishingSub] = useState<'c31_phish' | 'c32_phish'>('c31_phish');

  // Dynamic content switching variables
  const currentChapters = activeTopic === 'whatsapp' ? CHAPTERS : (activeTopic === 'pix' ? CHAPTERS_PIX : (activeTopic === 'phishing' ? CHAPTERS_PHISHING : CHAPTERS_PRIVACY));
  const currentChecklist = activeTopic === 'whatsapp' ? checklist : (activeTopic === 'pix' ? checklistPix : (activeTopic === 'phishing' ? checklistPhishing : checklistPrivacy));
  const currentQuizQuestions = activeTopic === 'whatsapp' ? QUIZ_QUESTIONS : (activeTopic === 'pix' ? QUIZ_QUESTIONS_PIX : (activeTopic === 'phishing' ? QUIZ_QUESTIONS_PHISHING : QUIZ_QUESTIONS_PRIVACY));

  // Save Progress
  useEffect(() => {
    localStorage.setItem('ebook_reading_progress', JSON.stringify(readingProgress));
  }, [readingProgress]);

  useEffect(() => {
    localStorage.setItem('ebook_reading_progress_pix', JSON.stringify(readingProgressPix));
  }, [readingProgressPix]);

  useEffect(() => {
    localStorage.setItem('ebook_reading_progress_phishing', JSON.stringify(readingProgressPhishing));
  }, [readingProgressPhishing]);

  useEffect(() => {
    localStorage.setItem('ebook_security_checklist', JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem('ebook_security_checklist_pix', JSON.stringify(checklistPix));
  }, [checklistPix]);

  useEffect(() => {
    localStorage.setItem('ebook_security_checklist_phishing', JSON.stringify(checklistPhishing));
  }, [checklistPhishing]);

  // Sync completedModules with automatic checklist progression
  useEffect(() => {
    setCompletedModules(prev => {
      const currentCompleted = { ...prev };
      let changed = false;

      // WhatsApp (Course 1, Module 1)
      const isWaDone = checklist.length > 0 && checklist.every(item => item.completed);
      if (isWaDone && !currentCompleted['1_1']) {
        currentCompleted['1_1'] = true;
        changed = true;
      }

      // Pix (Course 1, Module 2)
      const isPixDone = checklistPix.length > 0 && checklistPix.every(item => item.completed);
      if (isPixDone && !currentCompleted['1_2']) {
        currentCompleted['1_2'] = true;
        changed = true;
      }

      // Phishing (Course 1, Module 3)
      const isPhishDone = checklistPhishing.length > 0 && checklistPhishing.every(item => item.completed);
      if (isPhishDone && !currentCompleted['1_3']) {
        currentCompleted['1_3'] = true;
        changed = true;
      }

      // Privacy (Course 1, Module 4)
      const isPrivDone = checklistPrivacy.length > 0 && checklistPrivacy.every(item => item.completed);
      if (isPrivDone && !currentCompleted['1_4']) {
        currentCompleted['1_4'] = true;
        changed = true;
      }

      if (changed) {
        try {
          localStorage.setItem('school_completed_modules', JSON.stringify(currentCompleted));
        } catch {}
        return currentCompleted;
      }
      return prev;
    });
  }, [checklist, checklistPix, checklistPhishing, checklistPrivacy]);

  useEffect(() => {
    try {
      localStorage.setItem('saved_active_topic', activeTopic);
    } catch {}
  }, [activeTopic]);

  useEffect(() => {
    try {
      localStorage.setItem('saved_active_tab', activeTab);
    } catch {}
  }, [activeTab]);

  useEffect(() => {
    try {
      if (activeCourse) {
        localStorage.setItem('saved_active_course_id', String(activeCourse.id));
      } else {
        localStorage.removeItem('saved_active_course_id');
      }
    } catch {}
  }, [activeCourse]);

  useEffect(() => {
    try {
      if (activeModuleId !== null) {
        localStorage.setItem('saved_active_module_id', String(activeModuleId));
      } else {
        localStorage.removeItem('saved_active_module_id');
      }
    } catch {}
  }, [activeModuleId]);

  useEffect(() => {
    try {
      localStorage.setItem('font_size_scale', String(fontSizeScale));
    } catch {}
  }, [fontSizeScale]);

  useEffect(() => {
    if (!showTipCard) {
      try {
        localStorage.setItem('tip_card_seen', 'true');
      } catch {}
    }
  }, [showTipCard]);

  useEffect(() => {
    setIsPracticeMode(false);
    if (activeCourse && activeModuleId !== null) {
      setTimeout(() => {
        if (moduleContentRef.current) {
          const html = moduleContentRef.current.innerHTML;
          // Save to offline cache
          try {
            const cacheKey = `${activeCourse.id}_${activeModuleId}`;
            const saved = localStorage.getItem('school_offline_modules');
            const cache = saved ? JSON.parse(saved) : {};
            cache[cacheKey] = html;
            localStorage.setItem('school_offline_modules', JSON.stringify(cache));
          } catch (e) {
            console.warn('Failed to save module to offline cache', e);
          }

          const regex = /:::pratica([\s\S]*?):::/g;
          const matches = [...html.matchAll(regex)];
          if (matches.length > 0) {
            setHasPractice(true);
            setPracticeContent(matches.map(m => m[1]));
          } else {
            setHasPractice(false);
            setPracticeContent([]);
          }
        }
      }, 50);
    } else {
      setHasPractice(false);
    }
  }, [activeCourse, activeModuleId, activeC1Sub, activeC2Sub, activeC3Sub, activeC1PixSub, activeC2PixSub, activeC3PixSub, activeC4PixSub, activeC5PixSub, activeC6PixSub, activeC7PixSub, activeC8PixSub, activeC9PixSub, activeC10PixSub]);

  // Topic Switcher
  const handleTopicChange = (topic: 'whatsapp' | 'pix' | 'phishing') => {
    setActiveTopic(topic);
    setCurrentChapterId(0);
    setActiveTab('inicio');
    setMenuOpen(false);
    handleResetQuiz();
    setSimulatedChatTapHelp(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mark Chapter as Read
  const handleChapterSelect = (id: number) => {
    setCurrentChapterId(id);
    setActiveTab('capitulos');
    if (activeTopic === 'whatsapp') {
      setReadingProgress(prev => ({ ...prev, [id]: true }));
    } else if (activeTopic === 'pix') {
      setReadingProgressPix(prev => ({ ...prev, [id]: true }));
    } else if (activeTopic === 'phishing') {
      setReadingProgressPhishing(prev => ({ ...prev, [id]: true }));
    } else {
      setReadingProgressPrivacy(prev => ({ ...prev, [id]: true }));
    }
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextChapter = () => {
    if (currentChapterId < currentChapters.length - 1) {
      const nextId = currentChapterId + 1;
      setCurrentChapterId(nextId);
      if (activeTopic === 'whatsapp') {
        setReadingProgress(prev => ({ ...prev, [nextId]: true }));
      } else if (activeTopic === 'pix') {
        setReadingProgressPix(prev => ({ ...prev, [nextId]: true }));
      } else if (activeTopic === 'phishing') {
        setReadingProgressPhishing(prev => ({ ...prev, [nextId]: true }));
      } else {
        setReadingProgressPrivacy(prev => ({ ...prev, [nextId]: true }));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveTab('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterId > 0) {
      setCurrentChapterId(currentChapterId - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Toggle Checklist
  const toggleWa = (id: string) => setChecklist(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  const togglePix = (id: string) => setChecklistPix(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  const togglePhish = (id: string) => setChecklistPhishing(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  const togglePriv = (id: string) => setChecklistPrivacy(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));

  useEffect(() => {
    try { localStorage.setItem('ebook_security_checklist', JSON.stringify(checklist)); } catch {}
  }, [checklist]);
  
  useEffect(() => {
    try { localStorage.setItem('ebook_security_checklist_pix', JSON.stringify(checklistPix)); } catch {}
  }, [checklistPix]);
  
  useEffect(() => {
    try { localStorage.setItem('ebook_security_checklist_phishing', JSON.stringify(checklistPhishing)); } catch {}
  }, [checklistPhishing]);

  useEffect(() => {
    try { localStorage.setItem('ebook_security_checklist_privacy', JSON.stringify(checklistPrivacy)); } catch {}
  }, [checklistPrivacy]);

  const handleToggleChecklist = (id: string) => {
    if (activeTopic === 'whatsapp') {
      toggleWa(id);
    } else if (activeTopic === 'pix') {
      togglePix(id);
    } else if (activeTopic === 'phishing') {
      togglePhish(id);
    } else {
      togglePriv(id);
    }
  };

  // Calculate Security Score Percentage
  const completedItemsCount = currentChecklist.filter(item => item.completed).length;
  const securityPercent = Math.round((completedItemsCount / currentChecklist.length) * 100);

  // Get Security Status Level
  const getSecurityLevelInfo = () => {
    if (securityPercent === 0) {
      return { label: 'CRÍTICO 🚨', color: 'text-error font-extrabold', bg: 'bg-error-container/20 border-error', desc: 'Seu perfil está totalmente vulnerável. Configure os itens de segurança imediatamente para se blindar!' };
    }
    if (securityPercent <= 33) {
      return { label: 'ALERTA / BAIXO ⚠️', color: 'text-orange-600 font-bold', bg: 'bg-orange-50 border-orange-200', desc: 'Proteção inicial baixa. Você ainda está exposto a táticas de engenharia social rudimentares.' };
    }
    if (securityPercent <= 66) {
      return { label: 'MODERADO 🛡️', color: 'text-primary font-semibold', bg: 'bg-primary-container/10 border-primary-container/30', desc: 'Boa cobertura, mas com falhas pontuais. Proteja todos os flancos ativos da sua conta.' };
    }
    return { label: 'EXCELENTE ✅', color: 'text-secondary font-bold', bg: 'bg-secondary-container/20 border-secondary', desc: 'Fantástico! Você possui as defesas tecnológicas regulamentadas exigidas contra estelionatos familiares e sequestros digitais.' };
  };

  const securityLevel = getSecurityLevelInfo();

  // Handle Quiz Answer Selection
  const handleQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleFinishQuiz = () => {
    let score = 0;
    currentQuizQuestions.forEach(q => {
      const selectedIndex = quizAnswers[q.id];
      if (selectedIndex !== undefined && q.options[selectedIndex].isCorrect) {
        score += q.points;
      }
    });
    setQuizScore(score);
    setQuizFinished(true);
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizScore(0);
    setQuizFinished(false);
  };

  // Help copy templates helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  return (
    <div id="app_root" className="min-h-screen bg-surface flex flex-col font-sans transition-colors duration-200 selection:bg-primary-container selection:text-on-primary-container pb-24 md:pb-0">
      {showOnboarding && (
        <Onboarding 
          onComplete={(goToCourseOne) => {
            setShowOnboarding(false);
            if (goToCourseOne) {
              const course1 = ALL_COURSES.find(c => c.id === 1);
              if (course1) {
                setActiveCourse(course1);
              }
              setActiveModuleId(null);
              setActiveTab('capitulos');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }} 
        />
      )}
      
      {/* Top Header Navigation */}
      <header id="top_nav_bar" className="fixed top-0 left-0 right-0 z-50 h-16 bg-surface border-b border-outline-variant px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            id="logo_shield_btn"
            onClick={() => setActiveTab('inicio')} 
            className="flex items-center gap-2 text-primary font-display font-black text-lg select-none hover:opacity-80 active:scale-95 transition-transform"
          >
            <Shield id="shield_ico" className="w-[28px] h-[28px] text-primary fill-primary-container/20" />
            <span id="shield_lbl" className="hidden xs:inline">
              {activeTopic === 'whatsapp' ? 'Guia Anti-Golpe WhatsApp' : (activeTopic === 'pix' ? 'Guia Anti-Golpe Pix & Bancos' : 'Guia Anti-Golpe Links & Sites')}
            </span>
            <span id="shield_lbl_short" className="xs:hidden inline">
              {activeTopic === 'whatsapp' ? 'Anti-Golpe' : (activeTopic === 'pix' ? 'Anti-Golpe Pix' : 'Anti-Phishing')}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Active Navigation Menu Toggle */}
          <button 
            id="chapters_drawer_toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-surface-container transition-colors text-primary font-semibold text-sm"
          >
            <Menu id="menu_ico" className="w-5 h-5" />
            <span id="menu_lbl" className="hidden sm:inline">Sumário</span>
          </button>

          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant cursor-pointer"
            title="Alternar Modo Noturno"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>
          
          <button id="header_settings_dot" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors">
            <MoreVertical className="text-on-surface-variant w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Chapters Side Index / Modal Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div 
              id="drawer_backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#151c27] backdrop-blur-2xs"
            />
            <motion.div 
              id="drawer_content"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-surface shadow-2xl border-l border-outline-variant p-6 flex flex-col justify-between overflow-y-auto font-sans"
            >
              <div id="drawer_inner">
                <div id="drawer_header" className="flex items-center justify-between pb-6 border-b border-outline-variant mb-6">
                  <div className="flex items-center gap-2 text-primary">
                    <BookOpen className="w-5 h-5 font-bold" />
                    <h3 className="font-display font-bold text-lg">Guia Completo</h3>
                  </div>
                  <button 
                    id="drawer_close"
                    onClick={() => setMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-surface-container transition-colors"
                  >
                    <X className="w-5 h-5 text-on-surface-variant" />
                  </button>
                </div>

                <div id="drawer_list" className="space-y-2">
                  
                  {/* Topic switcher inside drawer */}
                  <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/65 flex flex-col gap-1.5 mb-2 text-left">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Mudar Linha de Estudo:</span>
                    <div className="grid grid-cols-3 gap-1 bg-surface-container p-1 rounded-lg">
                      <button 
                        onClick={() => handleTopicChange('whatsapp')}
                        className={`py-1.5 px-1 rounded-md font-bold text-[10px] transition-all cursor-pointer text-center ${activeTopic === 'whatsapp' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant'}`}
                      >
                        WhatsApp
                      </button>
                      <button 
                        onClick={() => handleTopicChange('pix')}
                        className={`py-1.5 px-1 rounded-md font-bold text-[10px] transition-all cursor-pointer text-center ${activeTopic === 'pix' ? 'bg-amber-600 text-white shadow-xs' : 'text-on-surface-variant'}`}
                      >
                        Pix/Bancos
                      </button>
                      <button 
                        onClick={() => handleTopicChange('phishing')}
                        className={`py-1.5 px-1 rounded-md font-bold text-[10px] transition-all cursor-pointer text-center ${activeTopic === 'phishing' ? 'bg-blue-600 text-white shadow-xs' : 'text-on-surface-variant'}`}
                      >
                        Phishing
                      </button>
                    </div>
                  </div>

                  <button 
                    id="drawer_tab_intro"
                    onClick={() => { setActiveTab('inicio'); setMenuOpen(false); }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border ${activeTab === 'inicio' ? 'bg-primary-container/10 border-primary-container text-primary font-bold' : 'border-transparent hover:bg-surface-container-low'}`}
                  >
                    <span className="text-sm">Pagina Inicial (Capa)</span>
                    <Shield className="w-4 h-4" />
                  </button>

                  <div className="pt-2 pb-1 text-xs text-on-surface-variant/70 uppercase font-semibold font-display tracking-wider text-left">
                    Capítulos do E-book
                  </div>
                  
                  {currentChapters.map(ch => {
                    const isRead = activeTopic === 'whatsapp' ? readingProgress[ch.id] : (activeTopic === 'pix' ? readingProgressPix[ch.id] : readingProgressPhishing[ch.id]);
                    const isActive = activeTab === 'capitulos' && currentChapterId === ch.id;
                    return (
                      <button
                        key={ch.id}
                        id={`drawer_cap_item_${ch.id}`}
                        onClick={() => handleChapterSelect(ch.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 border ${isActive ? (activeTopic === 'whatsapp' ? 'bg-primary border-primary text-white font-bold' : (activeTopic === 'pix' ? 'bg-amber-600 border-amber-600 text-white font-bold' : 'bg-blue-600 border-blue-600 text-white font-bold')) : 'border-transparent hover:bg-surface-container-low'}`}
                      >
                        <span className={`flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold font-display flex items-center justify-center ${isActive ? 'bg-white text-on-surface' : isRead ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-high text-on-surface-variant'}`}>
                          {isRead && !isActive ? <Check className="w-3.5 h-3.5" /> : ch.id}
                        </span>
                        <div className="flex-1">
                          <p className={`text-[10px] uppercase tracking-widest font-semibold ${isActive ? 'text-white' : 'text-on-surface-variant/80'}`}>{ch.tag}</p>
                          <h4 className="text-xs sm:text-sm leading-tight mt-0.5">{ch.title}</h4>
                        </div>
                      </button>
                    );
                  })}

                  <div className="pt-4 pb-1 text-xs text-on-surface-variant/70 uppercase font-semibold font-display tracking-wider text-left">
                    Testes & Checklist
                  </div>

                  <button 
                    id="drawer_tab_checklist"
                    onClick={() => { setActiveTab('checklist'); setMenuOpen(false); }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border ${activeTab === 'checklist' ? 'bg-secondary-container border-secondary text-on-secondary-container font-bold' : 'border-transparent hover:bg-surface-container-low'}`}
                  >
                    <span className="text-sm">Checklist de Segurança</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs bg-secondary hover:bg-opacity-90 text-white rounded-full px-2 py-0.5 font-bold">
                        {completedItemsCount}/{currentChecklist.length}
                      </span>
                      <CheckSquare className="w-4 h-4" />
                    </div>
                  </button>

                  <button 
                    id="drawer_tab_quiz"
                    onClick={() => { setActiveTab('quiz'); setMenuOpen(false); }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border ${activeTab === 'quiz' ? 'bg-primary-container/10 border-primary-container text-primary font-bold' : 'border-transparent hover:bg-surface-container-low'}`}
                  >
                    <span className="text-sm">Scam Simulator (Desafios)</span>
                    <Award className="w-4 h-4 text-primary" />
                  </button>

                  <button 
                    id="drawer_tab_emergency"
                    onClick={() => { setActiveTab('emergencia'); setMenuOpen(false); }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border ${activeTab === 'emergencia' ? 'bg-error-container/20 border-error text-error font-bold' : 'border-transparent hover:bg-surface-container-low'}`}
                  >
                    <span className="text-sm">Fui Vítima! O que fazer AGORA</span>
                    <AlertTriangle className="w-4 h-4 text-error" />
                  </button>
                </div>
              </div>

              <div id="drawer_footer" className="mt-8 pt-4 border-t border-outline-variant text-center">
                <p className="text-xs text-on-surface-variant/80">Guia de Proteção Eletrônica 2026</p>
                <div className="mt-2 w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-300 ${activeTopic === 'whatsapp' ? 'bg-primary' : (activeTopic === 'pix' ? 'bg-amber-600' : 'bg-blue-600')}`} 
                    style={{ width: `${Math.round((Object.keys(activeTopic === 'whatsapp' ? readingProgress : (activeTopic === 'pix' ? readingProgressPix : readingProgressPhishing)).length / currentChapters.length) * 100)}%` }}
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant/60 mt-1">Progresso de leitura: {Math.round((Object.keys(activeTopic === 'whatsapp' ? readingProgress : (activeTopic === 'pix' ? readingProgressPix : readingProgressPhishing)).length / currentChapters.length) * 100)}%</p>
                
                {/* Privacy and terms links inside sumário drawer */}
                <div className="mt-4 flex items-center justify-center gap-3 text-[11px] font-bold text-on-surface-variant/60 border-t border-dashed border-outline-variant/60 pt-3">
                  <button
                    onClick={() => {
                      setActiveTab('privacidade');
                      setMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-primary transition-colors cursor-pointer hover:underline"
                    id="drawer_link_privacy"
                  >
                    Privacidade
                  </button>
                  <span className="text-outline-variant">•</span>
                  <button
                    onClick={() => {
                      setActiveTab('termos');
                      setMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-primary transition-colors cursor-pointer hover:underline"
                    id="drawer_link_terms"
                  >
                    Termos de Uso
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main id="main_content_container" className="flex-1 pt-16 flex flex-col items-center">
        <div id="reading_view_width_limiter" className="w-full max-w-2xl px-4 sm:px-6 py-6 md:py-10 flex flex-col gap-6 md:gap-10">
          
          <AnimatePresence mode="wait">
            
            {/* TAB: INÍCIO (COVER & DEMOGRAPHICS) */}
            {activeTab === 'inicio' && (
              <motion.div
                key="inicio_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-8 text-left"
              >
                {/* Search Bar for Modules */}
                <div className="w-full">
                  <SearchBar onSelect={(courseId, moduleId) => {
                    const foundCourse = ALL_COURSES.find(c => c.id === courseId);
                    if (foundCourse) {
                      setActiveCourse(foundCourse);
                      if (foundCourse.status !== 'soon') {
                        setActiveModuleId(moduleId);
                      } else {
                        setActiveModuleId(null);
                      }
                      setActiveTab('capitulos');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }} />
                </div>

                {/* Hero Section Banner */}
                <section id="hero_wrapper_section" className="relative rounded-2xl overflow-hidden shadow-xl aspect-16/10 flex flex-col justify-end p-5 sm:p-8 border border-outline-variant bg-[#151c27]">
                  {/* Subtle graphical background overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-1" />
                  <img 
                    id="hero_background_img"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgABuINGsn_uBfBEjjtGr6a6pcuB16M0aoaEHgZ8hi91DN2pYYMrCZRQL81Vch22tzgduoNgfWF5XZcco2Z7vJVF1mlFyepb6xvL-7IVJhKCzPl7VJVpffMuudB5LkWVL5csSDq1EAN5cKVLvx-SVQTmoK0cLWpu-_mQRdLT4uTWGbqT2ejdoQUdEVvro8idGzJQ_dxAsaCot8aHlvRyU1gYbEHRqOzBQ_Q3e3rN_6wJH2x82-GyoH83UkunfLn4JIZXnkydbDI1w" 
                    alt="Cybersecurity digital protection network" 
                    className="absolute inset-0 w-full h-full object-cover opacity-35 object-center mix-blend-luminosity select-none"
                  />
                  
                  <div className="relative z-10 text-white flex flex-col items-start gap-2.5 font-display">
                    <span className="inline-block bg-primary-container text-on-primary-container text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-widest leading-none mb-1 border border-primary">
                      Plataforma Educacional
                    </span>
                    <h1 className="font-black text-2xl xs:text-3xl leading-tight text-white uppercase tracking-tight text-left">
                      ESCOLA DA PROTEÇÃO DIGITAL
                    </h1>
                  </div>
                </section>

                <section id="header_intro_meta" className="flex flex-col gap-2 text-left">
                  <h2 className="font-display text-xl font-bold text-primary max-w-lg leading-tight">
                    Domine as Melhores Práticas e Proteja Seu Dinheiro e Sua Família
                  </h2>
                  <div className="flex items-center gap-1.5 text-on-surface-variant text-xs font-sans">
                    <ClockIcon className="w-4 h-4 text-primary" />
                    <span>Aulas Práticas Integradas</span>
                    <span className="font-bold">•</span>
                    <span className="text-secondary font-bold">Diagnósticos Interativos</span>
                  </div>
                </section>

                {/* Regra de Ouro (Golden Rule Callout Card) */}
                <section id="regra_ouro_intro" className="bg-[#EFF6FF] border-2 border-primary/80 p-5 rounded-2xl flex gap-4 items-start shadow-sm leading-relaxed text-left">
                  <div className="bg-primary hover:bg-opacity-95 text-white p-2.5 rounded-xl flex-shrink-0 animate-pulse">
                    <AlertOctagon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-primary uppercase tracking-wider mb-0.5">REGRA DE OURO DA PREVENÇÃO</h4>
                    <p className="text-on-background text-base font-medium">
                      🚨 <span className="font-bold">Se tem senso de urgência excessivo ou atalho fácil, tem golpe.</span> Pare, respire e verifique através de canais independentes seguros.
                    </p>
                  </div>
                </section>

                {/* Dados Alarmantes (Stats) - Bento Grid Style */}
                {activeTopic === 'whatsapp' ? (
                  <section id="alarm_stats_section" className="flex flex-col gap-4 text-left">
                    <h3 id="alert_stats_hdr" className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
                      <TrendingUp className="text-tertiary w-5 h-5" />
                      Dados Alarmantes de Fraude (Brasil)
                    </h3>
                    
                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                      {/* Stat 1 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-tertiary shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">VÍTIMAS (Anual)</p>
                        <p className="font-display text-3xl font-extrabold text-tertiary mt-2">153 mil</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">Tentativas diárias reportadas no país</p>
                      </div>

                      {/* Stat 2 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-error shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">PREJUÍZO ACUMULADO</p>
                        <p className="font-display text-2xl xs:text-3xl font-extrabold text-error mt-2">R$ 10,1 bi</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">Desviados das famílias brasileiras por ano</p>
                      </div>

                      {/* Stat 3 (Double width grid layout) */}
                      <div className="xs:col-span-2 bg-surface-container-low p-5 rounded-2xl border border-outline-variant border-l-4 border-l-primary flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-primary uppercase tracking-wider">ALCANCE DA FRAUDE</p>
                          <p className="font-display font-black text-xl sm:text-2xl text-on-surface mt-1">41 milhões de brasileiros</p>
                          <p className="text-xs text-on-surface-variant mt-1.5 font-sans">Impactados de forma direta por mensagens suspeitas ou perfis fakes.</p>
                        </div>
                        <div className="bg-primary/10 text-primary p-2.5 rounded-full flex-shrink-0 animate-bounce-slow">
                          <Users className="w-6 h-6" />
                        </div>
                      </div>

                      {/* Stat 4 */}
                      <div className="xs:col-span-2 bg-white px-5 py-4 rounded-2xl border border-outline-variant border-l-4 border-l-secondary flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">TENDÊNCIA</p>
                          <p className="font-display font-extrabold text-xl text-secondary mt-1">+25% de clonagem de contas</p>
                          <p className="text-xs text-on-surface-variant mt-0.5 font-sans">Aumento contínuo de tentativas baseadas em engenharia social.</p>
                        </div>
                        <TrendingUp className="text-secondary w-8 h-8 flex-shrink-0 rotate-12" />
                      </div>
                    </div>
                  </section>
                ) : activeTopic === 'pix' ? (
                  <section id="alarm_stats_section_pix" className="flex flex-col gap-4 text-left">
                    <h3 id="alert_stats_hdr" className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
                      <TrendingUp className="text-amber-600 w-5 h-5" />
                      O Boom dos Golpes de Pix no Brasil
                    </h3>
                    
                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                      {/* Stat 1 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-amber-600 shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">PREJUÍZOS DO PIX (Anual)</p>
                        <p className="font-display text-3xl font-extrabold text-amber-600 mt-2">R$ 4,9 bi</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">Segundo dados consolidados do Banco Central</p>
                      </div>

                      {/* Stat 2 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-error shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">VÍTIMAS NO PIX</p>
                        <p className="font-display text-2xl xs:text-3xl font-extrabold text-error mt-2">28 milhões</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">De brasileiros atingidos de alguma forma por essa fraude</p>
                      </div>

                      {/* Stat 3 */}
                      <div className="xs:col-span-2 bg-surface-container-low p-5 rounded-2xl border border-outline-variant border-l-4 border-l-yellow-600 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-yellow-700 uppercase tracking-wider">GRUPO MAIS PROFENSOS</p>
                          <p className="font-display font-black text-xl sm:text-2xl text-on-surface mt-1">Acima de 50 anos (53%)</p>
                          <p className="text-xs text-on-surface-variant mt-1.5 font-sans">Faixa vulnerável que representa a metade de todos os valores perdidos em golpes eletrônicos.</p>
                        </div>
                        <div className="bg-amber-100 text-amber-700 p-2.5 rounded-full flex-shrink-0 animate-bounce-slow">
                          <Users className="w-6 h-6" />
                        </div>
                      </div>

                      {/* Stat 4 */}
                      <div className="xs:col-span-2 bg-white px-5 py-4 rounded-2xl border border-outline-variant border-l-4 border-l-secondary flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">CRESCIMENTO GERAL</p>
                          <p className="font-display font-extrabold text-xl text-secondary mt-1">Alta de mais de 35%</p>
                          <p className="text-xs text-on-surface-variant mt-0.5 font-sans">Casos fraudulentos que figuram entre os mais incidentes no país.</p>
                        </div>
                        <TrendingUp className="text-secondary w-8 h-8 flex-shrink-0 rotate-12" />
                      </div>
                    </div>
                  </section>
                ) : (
                  <section id="alarm_stats_section_phishing" className="flex flex-col gap-4 text-left">
                    <h3 id="alert_stats_hdr_phish" className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
                      <TrendingUp className="text-blue-600 w-5 h-5" />
                      Phishing: A Epidemia Digital no Brasil
                    </h3>
                    
                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                      {/* Stat 1 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-blue-600 shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">TENTATIVAS (Anual)</p>
                        <p className="font-display text-3xl font-extrabold text-blue-600 mt-2">553 mi</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">Média de 1,5 milhão por dia, líder na América Latina</p>
                      </div>

                      {/* Stat 2 */}
                      <div className="bg-white p-5 rounded-2xl border border-outline-variant border-l-4 border-l-error shadow-xs hover:translate-y-[-2px] transition-transform">
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">FALSA SEGURANÇA</p>
                        <p className="font-display text-2xl xs:text-3xl font-extrabold text-error mt-2">62% AL</p>
                        <p className="text-[11px] text-on-surface-variant mt-1.5 font-sans">Brasil detém mais da metade de todos os ataques da região</p>
                      </div>

                      {/* Stat 3 */}
                      <div className="xs:col-span-2 bg-surface-container-low p-5 rounded-2xl border border-outline-variant border-l-4 border-l-sky-600 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">A ARMADILHA DO HTTPS</p>
                          <p className="font-display font-black text-xl sm:text-2xl text-on-surface mt-1">Selo de Seguros Não Garante Site Real</p>
                          <p className="text-xs text-on-surface-variant mt-1.5 font-sans">Criminosos compram certificados de criptografia válidos para os seus domínios falsos com extrema agilidade.</p>
                        </div>
                        <div className="bg-sky-100 text-sky-700 p-2.5 rounded-full flex-shrink-0 animate-bounce-slow">
                          <Users className="w-6 h-6" />
                        </div>
                      </div>

                      {/* Stat 4 */}
                      <div className="xs:col-span-2 bg-white px-5 py-4 rounded-2xl border border-outline-variant border-l-4 border-l-secondary flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">MUDANÇA DE COMPORTAMENTO</p>
                          <p className="font-display font-extrabold text-xl text-secondary mt-1">85% por Mensagens Curtas</p>
                          <p className="text-xs text-on-surface-variant mt-0.5 font-sans">Surgimento acelerado de links clonadores por falsamento de Correios, IPVAs ou Bancos.</p>
                        </div>
                        <TrendingUp className="text-secondary w-8 h-8 flex-shrink-0 rotate-12" />
                      </div>
                    </div>
                  </section>
                )}

                {/* Info Card: O Cenário no Brasil */}
                <section id="brasil_scenario" className="bg-surface-container-high/60 rounded-2xl p-6 border border-outline-variant flex flex-col gap-4 text-left">
                  <div className="flex items-center gap-2.5">
                    <Shield className="text-primary w-[22px] h-[22px]" />
                    <h3 className="font-display font-bold text-lg text-on-surface">Modernidade com Segurança</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div className="flex gap-3 text-left">
                      <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-xs flex-shrink-0 text-secondary">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-on-surface">Transações Rápidas</h4>
                        <p className="text-xs text-on-surface-variant font-sans">A agilidade das redes e dos pagamentos transformou rotinas, mas requer olhos atentos.</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 text-left">
                      <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-xs flex-shrink-0 text-secondary">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-on-surface">Prevenção Simples</h4>
                        <p className="text-xs text-on-surface-variant font-sans">Reconhecer simulações visuais e táticas de urgência reverte 99% das investidas hackers.</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* As 3 Armas Emocionais */}
                <section id="emotional_weapons" className="flex flex-col gap-4 text-left">
                  <h3 className="font-display text-lg font-bold text-on-surface">
                    Como os Criminosos Mexem com Suas Emoções
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant">
                    Estelionatos eletrônicos só funcionam porque os atacantes exploram gatilhos mentais que paralisam o pensamento lógico:
                  </p>

                  <div className="flex flex-col gap-4 text-left">
                    {/* Weapon 1: Urgência */}
                    <div className="bg-white border rounded-2xl border-outline-variant border-l-4 border-l-tertiary p-5 shadow-xs transition-shadow hover:shadow-xs">
                      <div className="flex items-center gap-2 text-tertiary mb-2 font-bold font-display">
                        <ClockIcon className="w-5 h-5" />
                        <h4>Urgência Artificial</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant">
                        O criminoso te impede de conferir as informações com clareza criando um pretexto de transação relâmpago que exige envio financeiro imediato.
                      </p>
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs italic text-on-surface-variant mt-3 border border-outline-variant/30 leading-relaxed text-left font-sans">
                        “Mãe! Preciso pagar esse boleto agora antes que vença! Pode me mandar R$ 980 rápido por Pix?”
                      </div>
                    </div>

                    {/* Weapon 2: Medo */}
                    <div className="bg-white border rounded-2xl border-outline-variant border-l-4 border-l-error p-5 shadow-xs transition-shadow hover:shadow-xs">
                      <div className="flex items-center gap-2 text-error mb-2 font-bold font-display">
                        <AlertTriangle className="w-5 h-5 animate-bounce-slow" />
                        <h4>Manipulação por Medo</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant">
                        Criam alertas alarmantes de vulnerabilidades de segurança fictícias ou bloqueio imediato de contas correntes importantes.
                      </p>
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs italic text-on-surface-variant mt-3 border border-outline-variant/30 leading-relaxed text-left font-sans">
                        “Aviso preventivo: Transferência de R$ 3.850,00 da sua conta em andamento. Caso não reconheça, toque no link do suporte.”
                      </div>
                    </div>

                    {/* Weapon 3: Autoridade */}
                    <div className="bg-white border rounded-2xl border-outline-variant border-l-4 border-l-primary p-5 shadow-xs transition-shadow hover:shadow-xs">
                      <div className="flex items-center gap-2 text-primary mb-2 font-bold font-display">
                        <UserCheck className="w-5 h-5" />
                        <h4>Autoridade Falsa</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant">
                        Ostentam logos e codificações convincentes para imitar gerentes bancários, o SAC oficial de pagamentos corporativos ou fiscais.
                      </p>
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs italic text-on-surface-variant mt-3 border border-outline-variant/30 leading-relaxed text-left font-sans">
                        “Aqui fala o Gerente Geral de Reduções de Risco do Banco Central. Iniciando protocolo de devolução MED.”
                      </div>
                    </div>
                  </div>
                </section>

                {/* Primary CTA - Start Chapter 1 */}
                <section id="cta_wrapper" className="mt-4 flex flex-col gap-3">
                  <button 
                    id="start_read_btn"
                    onClick={() => {
                      setActiveCourse(null);
                      setActiveModuleId(null);
                      setActiveTab('capitulos');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full bg-primary hover:bg-opacity-90 text-white font-display font-bold text-base sm:text-lg py-4 px-6 rounded-2xl transition-all shadow-lg active:scale-97 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Acessar Plataforma de Cursos
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <p className="text-center text-xs text-on-surface-variant leading-relaxed font-sans">
                    Acesse nossa escola e descubra todos os módulos disponíveis para a sua proteção.
                  </p>
                </section>

              </motion.div>
            )}

            {/* TAB: CAPÍTULOS DE LEITURA */}
            {activeTab === 'capitulos' && (
              <motion.div
                key={`chapter_${activeTopic}_${currentChapterId}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-8 text-left"
              >
                {/* Search Bar for Modules */}
                <div className="w-full">
                  <SearchBar onSelect={(courseId, moduleId) => {
                    const foundCourse = ALL_COURSES.find(c => c.id === courseId);
                    if (foundCourse) {
                      setActiveCourse(foundCourse);
                      if (foundCourse.status !== 'soon') {
                        setActiveModuleId(moduleId);
                      } else {
                        setActiveModuleId(null);
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }} />
                </div>

                {isOffline && (
                  <div className="bg-amber-100 border border-amber-200 text-slate-800 p-4 rounded-xl flex items-start gap-3 shadow-sm font-medium">
                    <span className="text-xl">📵</span>
                    <p className="text-sm">Você está sem internet. Módulos já acessados estão disponíveis normalmente.</p>
                  </div>
                )}

                {/* Main School Content Rendering */}
                <div className="flex-1 pb-24 text-left">
                  {!activeCourse ? (
                    <Vitrine 
                      completedCourses={completedCourses}
                      completedModules={completedModules}
                      purchasedCourseIds={purchasedCourseIds}
                      onSelectCourse={(course) => {
                        setActiveCourse(course);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }} 
                    />
                  ) : activeCourse.status === 'soon' ? (
                    <CoursePreview course={activeCourse} onBack={() => {
                      setActiveCourse(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} />
                  ) : activeModuleId === null ? (
                    <div className="p-6">
                      <button 
                        onClick={() => setActiveCourse(null)} 
                        className="mb-4 flex items-center text-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 mr-1" /> Voltar para Escola
                      </button>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-4xl p-3 rounded-lg" style={{ backgroundColor: `${activeCourse.color}20` }}>
                          {activeCourse.icon}
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold font-display leading-tight">{activeCourse.title}</h2>
                          <p className="text-sm text-on-surface-variant mt-1">{activeCourse.description}</p>
                        </div>
                      </div>

                      {completedCourses[activeCourse.id] && (
                        <div className="bg-emerald-50 border border-emerald-200 text-slate-800 rounded-3xl p-5 sm:p-6 mb-8 mt-4 shadow-sm flex flex-col sm:flex-row items-center gap-4 animate-fade-in text-left">
                          <div className="bg-emerald-100 text-emerald-700 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 select-none">
                            🏆
                          </div>
                          <div className="text-center sm:text-left">
                            <h3 className="text-base sm:text-lg font-black font-display text-emerald-950 leading-tight">
                              Parabéns! Você concluiu este curso!
                            </h3>
                            <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed mt-1 font-sans">
                              Você completou todos os {activeCourse.modules.length} módulos de <strong>{activeCourse.title}</strong> e aprendeu a se proteger digitalmente. Continue praticando com o Simulador de Desafios!
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-8 space-y-3 relative">
                        <h3 className="font-bold text-on-surface mb-2 tracking-wide uppercase text-xs">Módulos do Curso ({activeCourse.modules.length})</h3>
                        
                        {moduleLockToast && (
                          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-800 text-white font-sans text-xs font-bold px-6 py-3.5 rounded-2xl shadow-xl z-50 flex items-center gap-3 animate-pulse border-amber-500/30 max-w-[90%] sm:max-w-md">
                            <Lock className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                            <span className="leading-tight">{moduleLockToast}</span>
                          </div>
                        )}

                        {activeCourse.modules.map(module => {
                          const isModuleSoon = false;
                          let isCached = false;
                          try {
                            const cacheKey = `${activeCourse.id}_${module.id}`;
                            const saved = localStorage.getItem('school_offline_modules');
                            if (saved) {
                              const cache = JSON.parse(saved);
                              isCached = !!cache[cacheKey];
                            }
                          } catch {}

                          const showOfflineBlocked = isOffline && !isCached;

                          return (
                            <div 
                              key={module.id} 
                              className={`p-5 border rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between transition-all cursor-pointer shadow-sm gap-3 ${
                                isModuleSoon || showOfflineBlocked
                                  ? 'border-slate-100 bg-slate-50/50 opacity-70 hover:opacity-100'
                                  : 'hover:bg-surface-container hover:border-outline hover:shadow-md'
                              }`}
                              onClick={() => {
                                if (isModuleSoon) {
                                  setModuleLockToast(`O Módulo "${module.title}" estará disponível em breve!`);
                                  setTimeout(() => {
                                    setModuleLockToast(null);
                                  }, 3500);
                                  return;
                                }
                                if (showOfflineBlocked) {
                                  setModuleLockToast(`Este módulo precisa de internet para o primeiro acesso. Conecte-se e tente novamente.`);
                                  setTimeout(() => {
                                    setModuleLockToast(null);
                                  }, 3500);
                                  return;
                                }
                                setActiveModuleId(module.id);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                                  isModuleSoon ? 'bg-slate-200 text-slate-500' : 'bg-primary/10 text-primary'
                                }`}>
                                  {module.id}
                                </div>
                                <span className={`font-semibold leading-tight ${isModuleSoon ? 'text-slate-500' : 'text-on-surface'}`}>
                                  {module.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 self-end sm:self-auto shrink-0 mt-2 sm:mt-0 flex-wrap justify-end">
                                {module.wordCount && (
                                  <span className={`text-[11px] px-2.5 py-1 rounded-full font-bold border flex items-center gap-1 ${
                                    isModuleSoon ? 'bg-slate-100 text-slate-400 border-transparent' : 'bg-blue-50 text-blue-700 border-blue-100'
                                  }`}>
                                    <span className="text-sm">⏱️</span> {Math.ceil(module.wordCount / 150)} min
                                  </span>
                                )}

                                {isCached ? (
                                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold border border-emerald-100 flex items-center gap-1">
                                    <span className="text-sm">📥</span> Disponível offline
                                  </span>
                                ) : (
                                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-bold border border-slate-200 flex items-center gap-1">
                                    <span className="text-sm">☁️</span> Precisa de internet
                                  </span>
                                )}

                                {isModuleSoon ? (
                                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider hidden sm:inline-block">
                                    Em breve
                                  </span>
                                ) : module.isBonus ? (
                                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest hidden sm:inline-block">
                                    Presente
                                  </span>
                                ) : null}

                                {isModuleSoon ? (
                                  <Lock className="w-4 h-4 text-slate-400" />
                                ) : showOfflineBlocked ? (
                                  <Lock className="w-4 h-4 text-slate-400" />
                                ) : (
                                  <ChevronRight className="w-5 h-5 text-outline-variant" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-6">
                      <button 
                        onClick={() => setActiveModuleId(null)} 
                        className="mb-6 flex items-center text-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 mr-1" /> Voltar para {activeCourse.title}
                      </button>
                      
                      <div className="flex items-center gap-3 text-xs font-bold font-display uppercase tracking-widest text-primary mb-2 flex-wrap">
                        <span>Módulo {activeModuleId} de {activeCourse.modules.length}</span>
                        {(() => {
                          const mod = activeCourse.modules.find(m => m.id === activeModuleId);
                          if (mod && mod.wordCount) {
                            return (
                              <div className="flex items-center gap-2">
                                <span className="text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full font-sans tracking-normal capitalize flex items-center gap-1">
                                  <span className="text-sm">⏱️</span> ~{Math.ceil(mod.wordCount / 150)} min de leitura
                                </span>
                                <span className="text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full font-sans tracking-normal capitalize flex items-center gap-1 border border-blue-100">
                                  <span className="text-sm">🔊</span> ~{Math.ceil(mod.wordCount / 130)} min ouvindo
                                </span>
                              </div>
                            );
                          }
                          return null;
                        })()}
                      </div>

                      <div className="flex justify-between items-start mb-8 gap-4">
                        <h2 className="text-2xl sm:text-3xl font-display font-black leading-tight">
                          {activeCourse.modules.find(m => m.id === activeModuleId)?.title}
                        </h2>
                        <div className="flex gap-2 shrink-0 mt-1 flex-col sm:flex-row items-end sm:items-center">
                          <div className="flex bg-slate-100 rounded-full p-1 border border-slate-200 shadow-sm shrink-0 hide-on-print">
                            <button onClick={() => window.print()} className="w-10 h-8 flex items-center justify-center rounded-full hover:bg-white text-slate-700 text-lg cursor-pointer transition-colors" title="Imprimir módulo">
                              🖨️
                            </button>
                            <div className="w-px bg-slate-200 mx-1 my-1"></div>
                            <button onClick={() => {
                              setIsPracticeMode(true);
                              setTimeout(() => {
                                window.print();
                                setIsPracticeMode(false);
                              }, 150);
                            }} className="w-10 h-8 flex items-center justify-center rounded-full hover:bg-white text-slate-700 text-lg cursor-pointer transition-colors" title="Imprimir só o Modo Prática">
                              📋
                            </button>
                          </div>

                          <button 
                            onClick={toggleReading}
                            className={`hide-on-print flex items-center justify-center gap-2 px-4 h-10 rounded-full font-bold text-sm transition-colors border shadow-sm ${
                              isReading 
                                ? 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200 cursor-pointer' 
                                : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer'
                            }`}
                          >
                            {isReading && !isPaused ? '⏸️ Pausar' : '🔊 Ouvir esta aula'}
                          </button>
                          
                          <div className="flex bg-slate-100 rounded-full p-1 border border-slate-200 shadow-sm shrink-0 hide-on-print">
                            <button onClick={() => setFontSizeScale(Math.max(0.88, fontSizeScale - 0.125))} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-slate-700 text-sm font-bold uppercase cursor-pointer" title="Diminuir fonte">a-</button>
                            <button onClick={() => setFontSizeScale(1)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-slate-700 text-base font-bold uppercase cursor-pointer" title="Fonte normal">a</button>
                            <button onClick={() => setFontSizeScale(Math.min(1.75, fontSizeScale + 0.125))} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-slate-700 text-lg font-bold uppercase cursor-pointer" title="Aumentar fonte">A+</button>
                          </div>
                        </div>
                      </div>
                      
                      {showTipCard && (
                        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8 relative shadow-sm text-left">
                          <button onClick={() => setShowTipCard(false)} className="absolute top-4 right-4 text-blue-400 hover:text-blue-600 bg-white rounded-full p-1 cursor-pointer">
                            <X className="w-4 h-4" />
                          </button>
                          <h3 className="text-blue-800 font-bold flex items-center gap-2 mb-3">
                            <span className="text-xl">💡</span> DICA IMPORTANTE
                          </h3>
                          <div className="text-sm text-blue-900 space-y-3 leading-relaxed pr-6 font-medium">
                            <p>Este módulo tem passos práticos para fazer no celular. Para facilitar:</p>
                            <p>📄 Toque em <strong>'Modo Prática'</strong> e imprima o passo a passo para seguir no papel</p>
                            <p>🔊 Toque em <strong>'Ouvir'</strong> para escutar as instruções enquanto pratica</p>
                            <p>📱 Ou leia um passo, minimize o app, pratique, e volte para o próximo</p>
                          </div>
                        </div>
                      )}

                      {/* Practice Mode Overlay */}
                      {isPracticeMode && (
                        <div className="bg-white rounded-3xl p-6 sm:p-8 min-h-[50vh] animate-fade-in text-left border border-outline-variant shadow-lg mb-8">
                          <div className="text-center mb-10 pb-6 border-b border-outline-variant">
                            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 mb-2">📋 MODO PRÁTICA — {activeCourse.modules.find(m => m.id === activeModuleId)?.title}</h2>
                            <p className="text-lg text-slate-600 font-medium">Siga os passos abaixo no seu celular</p>
                          </div>
                          
                          <div className="flex flex-col gap-10">
                            {practiceContent.map((htmlBlock, i) => (
                              <div key={i} className="text-2xl leading-relaxed text-slate-900 space-y-6 [&>p]:mb-4 [&_strong]:text-emerald-700" dangerouslySetInnerHTML={{ __html: htmlBlock }} />
                            ))}
                          </div>

                          <div className="mt-16 pt-8 border-t border-outline-variant flex flex-col sm:flex-row gap-4">
                            <button onClick={() => window.print()} className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-lg">
                              🖨️ Imprimir este passo a passo
                            </button>
                            <button onClick={() => setIsPracticeMode(false)} className="flex-1 py-4 bg-outline text-white font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-lg">
                              <ChevronLeft className="w-5 h-5" /> Voltar para a aula completa
                            </button>
                          </div>
                        </div>
                      )}

                      <style>{`
                        .module-readable-content {
                          --f-scale: ${fontSizeScale};
                        }
                        .module-readable-content p, .module-readable-content li { font-size: calc(1rem * var(--f-scale)) !important; line-height: 1.6 !important; }
                        .module-readable-content h1 { font-size: calc(2.25rem * var(--f-scale)) !important; line-height: 1.2 !important; }
                        .module-readable-content h2 { font-size: calc(1.5rem * var(--f-scale)) !important; line-height: 1.3 !important; }
                        .module-readable-content h3 { font-size: calc(1.25rem * var(--f-scale)) !important; line-height: 1.4 !important; }
                        .module-readable-content .text-xs { font-size: calc(0.75rem * var(--f-scale)) !important; }
                        .module-readable-content .text-sm { font-size: calc(0.875rem * var(--f-scale)) !important; }
                        .module-readable-content .text-base { font-size: calc(1rem * var(--f-scale)) !important; line-height: 1.6 !important; }
                        .module-readable-content .text-lg { font-size: calc(1.125rem * var(--f-scale)) !important; line-height: 1.5 !important; }
                        .module-readable-content .text-xl { font-size: calc(1.25rem * var(--f-scale)) !important; line-height: 1.4 !important; }
                        .module-readable-content .text-2xl { font-size: calc(1.5rem * var(--f-scale)) !important; line-height: 1.3 !important; }
                        .module-readable-content .text-3xl { font-size: calc(1.875rem * var(--f-scale)) !important; }
                        .module-readable-content .text-4xl { font-size: calc(2.25rem * var(--f-scale)) !important; }
                        .hide-practice-markers span.practice-marker { display: none !important; }
                      `}</style>

                      {/* Render Module Content Based on Selection */}
                      <div ref={moduleContentRef} className={`flex flex-col gap-8 module-readable-content hide-practice-markers ${isPracticeMode ? 'hidden' : ''}`}>
                        {activeCourse.id === 1 && activeModuleId === 1 && (
                           <div className="flex flex-col gap-12 text-left">
                             <div className="p-4 bg-tertiary/10 border border-tertiary/30 rounded-xl mb-4">
                               <p className="text-sm text-tertiary font-bold">ℹ️ Guia Completo: Golpes no WhatsApp.</p>
                               <p className="text-xs text-on-surface-variant mt-1">Conclua a leitura abaixo para entender como blindar sua conta.</p>
                             </div>
                             
                             <ChapterZero />
                             
                             <ChapterOne 
                               activeSub={activeC1Sub}
                               onChangeSub={setActiveC1Sub}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterTwo 
                               activeSub={activeC2Sub}
                               onChangeSub={setActiveC2Sub}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterThree 
                               activeSub={activeC3Sub}
                               onChangeSub={setActiveC3Sub}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterFour />
                             <ChapterFive />
                             <ChapterSix />
                             <ModuleSummary summary={activeCourse.modules.find(m => m.id === 1)?.summary || []} />
                             <ModuleChecklist moduleTitle="Golpes no WhatsApp" items={checklist} onToggle={toggleWa} />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId === 2 && (
                           <div className="flex flex-col gap-12 text-left">
                             <div className="p-4 bg-tertiary/10 border border-tertiary/30 rounded-xl mb-4">
                               <p className="text-sm text-tertiary font-bold">ℹ️ Guia Completo: Golpes do Pix.</p>
                               <p className="text-xs text-on-surface-variant mt-1">Conclua a leitura abaixo para entender como blindar sua conta bancária.</p>
                             </div>
                             
                             <PixIntro />
                             
                             <ChapterOnePix 
                               activeSub={activeC1PixSub as any}
                               onChangeSub={setActiveC1PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterTwoPix 
                               activeSub={activeC2PixSub as any}
                               onChangeSub={setActiveC2PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterThreePix 
                               activeSub={activeC3PixSub as any}
                               onChangeSub={setActiveC3PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterFourPix 
                               activeSub={activeC4PixSub as any}
                               onChangeSub={setActiveC4PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterFivePix 
                               activeSub={activeC5PixSub as any}
                               onChangeSub={setActiveC5PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterSixPix 
                               activeSub={activeC6PixSub as any}
                               onChangeSub={setActiveC6PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterSevenPix 
                               activeSub={activeC7PixSub as any}
                               onChangeSub={setActiveC7PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterEightPix 
                               activeSub={activeC8PixSub as any}
                               onChangeSub={setActiveC8PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterNinePix 
                               activeSub={activeC9PixSub as any}
                               onChangeSub={setActiveC9PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterTenPix 
                               activeSub={activeC10PixSub as any}
                               onChangeSub={setActiveC10PixSub as any}
                               tapHelpId={simulatedChatTapHelp}
                               onTapHelp={setSimulatedChatTapHelp}
                             />

                             <ChapterElevenPix />
                             <ModuleSummary summary={activeCourse.modules.find(m => m.id === 2)?.summary || []} />
                             <ModuleChecklist moduleTitle="Golpes do Pix e Bancos" items={checklistPix} onToggle={togglePix} />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId === 3 && (
                           <div className="flex flex-col gap-12 text-left">
                             <div className="p-4 bg-tertiary/10 border border-tertiary/30 rounded-xl mb-4">
                               <p className="text-sm text-tertiary font-bold">ℹ️ Guia Completo: Links Perigosos & Phishing.</p>
                               <p className="text-xs text-on-surface-variant mt-1">Conclua a leitura abaixo para entender como blindar sua navegação.</p>
                             </div>
                             
                             <PhishingIntro />
                             
                             <ChapterOnePhishing />
                             <ChapterTwoPhishing />
                             <ChapterThreePhishing />
                             <ChapterFourPhishing />
                             <ChapterFivePhishing />
                             <ChapterSixPhishing />
                             <ChapterSevenPhishing />
                             <ChapterEightPhishing />
                             <ChapterNinePhishing />
                             <OfficialSitesReference />
                             <EndingGancho2026 />
                             <FinalPagePhishing />
                             <ModuleSummary summary={activeCourse.modules.find(m => m.id === 3)?.summary || []} />
                             <ModuleChecklist moduleTitle="Links Perigosos e Sites Falsos" items={checklistPhishing} onToggle={togglePhish} />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId === 4 && (
                           <div className="flex flex-col gap-12 text-left">
                             <div className="p-4 bg-tertiary/10 border border-tertiary/30 rounded-xl mb-4">
                               <p className="text-sm text-tertiary font-bold">ℹ️ Guia Completo: Senhas, Celular e Privacidade.</p>
                               <p className="text-xs text-on-surface-variant mt-1">Conclua a leitura abaixo para entender como blindar suas senhas e seu celular.</p>
                             </div>
                             
                             <PrivacyIntro />
                             <ChapterOnePrivacy />
                             <ChapterTwoPrivacy />
                             <ChapterThreePrivacy />
                             <ChapterFourPrivacy />
                             <ChapterFivePrivacy />
                             <ChapterSixPrivacy />
                             <ChapterSevenPrivacy />
                             <ChapterEightPrivacy />
                             <ChapterNinePrivacy />
                             <MegaChecklistPrivacy />
                             <ModuleSummary summary={activeCourse.modules.find(m => m.id === 4)?.summary || []} />
                             <ModuleChecklist moduleTitle="Senhas, Celular e Privacidade" items={checklistPrivacy} onToggle={togglePriv} />
                             <MegaConclusionPrivacy />
                             <FinalSummaryPrivacy />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId === 5 && (
                           <div className="flex flex-col gap-12 text-left">
                             <div className="p-4 bg-error-container/20 border border-error/30 rounded-xl mb-4">
                               <p className="text-sm text-error font-bold flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Bônus: Golpes com IA.</p>
                               <p className="text-xs text-on-surface-variant mt-1">Descubra os perigos dos DeepFakes e proteção de voz.</p>
                             </div>
                             
                             <AIIntro />
                             <ChapterOneAI />
                             <ChapterTwoAI />
                             <ChapterThreeAI />
                             <ChapterFourAI />
                             <ChapterFiveAI />
                             <ChapterSixAI />
                             <ChapterSevenAI />
                             <ChapterEightAI />
                             <ChapterNineAI />
                             <ChapterTenAI />
                             <MegaChecklistAI />
                             <EmotionalSectionAI />
                             <FutureSectionAI />
                             <FinalSummaryAI />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId === 6 && (
                           <div className="animate-fade-in pb-16">
                             <EmergencyIntro />
                             <EmergencyPanel />
                             <ProtocoloA />
                             <ProtocoloB />
                             <ProtocoloC />
                             <ProtocoloD />
                             <ProtocoloE />
                             <ProtocoloF />
                             <ProtocoloG />
                             <ReunirProvas />
                             <ModelosAvisos />
                             <ContatosUteis />
                             <MegaChecklist />
                             <SeusDireitos />
                             <SecaoEmocional />
                             <PaginaFinal />
                           </div>
                        )}
                        {activeCourse.id === 1 && activeModuleId > 6 && (
                           <div className="p-8 text-center bg-surface-container rounded-2xl border border-outline-variant">
                             <div className="text-4xl mb-4">🚧</div>
                             <h3 className="font-bold text-lg mb-2">Módulo em Desenvolvimento</h3>
                             <p className="text-sm text-on-surface-variant">O conteúdo deste módulo será liberado em breve na próxima atualização da escola.</p>
                           </div>
                        )}

                        <ModuleFAQ courseId={activeCourse.id} moduleId={activeModuleId} />

                        {/* MUDANÇA 16 — MELHORIAS DE NAVEGAÇÃO COMPONENT */}
                        {activeCourse && activeModuleId !== null && (
                          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 text-left relative overflow-hidden shadow-xs">
                            {activeModuleId < activeCourse.modules.length ? (
                              // Se NÃO é o último módulo do curso
                              <div>
                                <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest mb-2 font-monoUnified">
                                  <span>➡️ Próximo Módulo</span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
                                  {activeCourse.modules.find(m => m.id === activeModuleId + 1)?.title || "Próximo Conteúdo"}
                                </h3>
                                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 mb-6 font-sans">
                                  <span>⏱️</span>
                                  <span>~{activeModuleId === 1 ? '15' : (activeModuleId === 2 ? '18' : (activeModuleId === 3 ? '10' : (activeModuleId === 4 ? '12' : '20')))} min</span>
                                </div>
                                <button 
                                  onClick={() => {
                                    setIsPracticeMode(false);
                                    handleAdvanceModule();
                                  }}
                                  className="w-full sm:w-auto bg-primary hover:bg-opacity-95 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md active:scale-97 cursor-pointer flex items-center justify-center gap-2 font-sans"
                                  id="btn_continue_next_module"
                                >
                                  Continuar <ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              // Se É o último módulo do curso
                              <div>
                                <div className="flex items-center gap-2 text-xs font-black text-emerald-600 uppercase tracking-widest mb-2 font-monoUnified">
                                  <span>🎓 Curso Concluído!</span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-1">
                                  Você completou {activeCourse.title}
                                </h3>
                                <p className="text-sm text-slate-600 mb-6 font-medium leading-relaxed">
                                  Parabéns pela sua dedicação! Você adquiriu as habilidades vitais para se proteger e proteger sua família contra ameaças e golpes digitais.
                                </p>
                                
                                <div className="flex flex-col sm:flex-row gap-3 font-sans">
                                  <button 
                                    onClick={() => setShowCertificateModal(true)}
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2"
                                    id="btn_complete_view_certificate"
                                  >
                                    📜 Ver certificado
                                  </button>
                                  
                                  {courseRatings[activeCourse.id] ? (
                                    <div className="flex-1 flex items-center justify-center gap-1.5 py-3.5 text-sm font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-100">
                                      <span>Sua nota: {courseRatings[activeCourse.id]} ⭐</span>
                                    </div>
                                  ) : (
                                    <div className="flex-1 flex flex-col justify-center items-center gap-1 bg-white border border-slate-200 rounded-xl p-2">
                                      <span className="text-[10px] font-black uppercase text-slate-400">Avalie o Curso</span>
                                      <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map(stars => (
                                          <button 
                                            key={stars}
                                            onClick={() => {
                                              const newRatings = { ...courseRatings, [activeCourse.id]: stars };
                                              setCourseRatings(newRatings);
                                              try {
                                                localStorage.setItem('school_course_ratings', JSON.stringify(newRatings));
                                              } catch {}
                                            }}
                                            className="text-lg hover:scale-125 transition-transform animate-pulse"
                                            title={`${stars} estrelas`}
                                          >
                                            ⭐
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  <button 
                                    onClick={() => {
                                      const nextCourse = ALL_COURSES.find(c => c.id === activeCourse.id + 1);
                                      if (nextCourse) {
                                        setActiveCourse(nextCourse);
                                        setActiveModuleId(null);
                                      } else {
                                        setActiveCourse(null);
                                        setActiveModuleId(null);
                                      }
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-all active:scale-97 cursor-pointer flex items-center justify-center gap-2"
                                    id="btn_complete_next_course"
                                  >
                                    ➡️ Ver próximo curso
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Formatted Bottom Navigation with Practice Mode */}
                      <nav className="sticky bottom-4 z-50 flex flex-col sm:flex-row gap-3 mt-12 font-sans p-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_-4px_30px_rgba(0,0,0,0.15)] border border-slate-200">
                        {hasPractice && (
                          <button
                            onClick={() => {
                              setIsPracticeMode(!isPracticeMode);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-4 py-3 sm:py-4 rounded-xl font-bold transition-all text-sm active:scale-95 cursor-pointer flex-1 shadow-sm ${
                              isPracticeMode 
                                ? 'bg-slate-800 text-white hover:bg-slate-900 border border-slate-700' 
                                : 'bg-[#059669] text-white hover:bg-emerald-700 border border-emerald-600'
                            }`}
                          >
                            <span className="text-lg sm:text-base">{isPracticeMode ? '📖' : '📋'}</span>
                            <span>{isPracticeMode ? 'Aula Completa' : 'Modo Prática'}</span>
                          </button>
                        )}
                        
                        <div className="flex gap-3 flex-1 h-full">
                          <button 
                            onClick={() => {
                              setIsPracticeMode(false);
                              setActiveModuleId(activeModuleId > 1 ? activeModuleId - 1 : null);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="flex-1 sm:flex-none sm:w-auto px-4 flex items-center justify-center gap-2 py-3 sm:py-4 border-2 border-slate-200 rounded-xl font-bold transition-all text-xs sm:text-sm active:scale-95 text-slate-700 hover:bg-slate-50 cursor-pointer bg-white"
                            title="Módulo Anterior"
                          >
                            <ChevronLeft className="w-5 h-5 sm:mr-1" /> <span className="hidden sm:inline">Anterior</span>
                          </button>
                          
                          <button 
                            onClick={() => {
                              setIsPracticeMode(false);
                              handleAdvanceModule();
                            }}
                            className="flex-[2] flex items-center justify-center gap-2 py-3 sm:py-4 bg-primary text-white rounded-xl font-bold hover:bg-opacity-95 shadow-md transition-all text-xs sm:text-sm active:scale-95 cursor-pointer"
                          >
                            {activeModuleId === activeCourse.modules.length 
                              ? 'Concluir Curso' 
                              : 'Próximo Módulo'}
                            {activeModuleId !== activeCourse.modules.length && <ChevronRight className="w-4 h-4" />}
                          </button>
                        </div>
                      </nav>

                    </div>
                  )}
                </div>
              </motion.div>
            )}
            {activeTab === 'checklist' && (
              <motion.div
                key="checklist_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div id="checklist_hdr" className="flex flex-col gap-2">
                  <h1 className="font-display font-black text-2xl text-on-surface flex items-center gap-2">
                    <CheckSquare className="w-6 h-6 text-primary" />
                    Checklist de Segurança Preventiva
                  </h1>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Marque os itens à medida que os configura em seu telefone. O sistema calcula automaticamente seu progresso em real-time e exibe seu índice de proteção.
                  </p>
                </div>

                {/* Score Status Widget */}
                <div className={`p-6 rounded-2xl border ${securityLevel.bg} flex flex-col gap-4 shadow-2xs`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Classificação do Seu Perfil:</span>
                    <span className={`text-base font-black ${securityLevel.color}`}>{securityLevel.color.includes('secondary') ? 'BLINDADO 🛡️' : securityLevel.label}</span>
                  </div>
                  
                  {/* Visual gauge representation */}
                  <div className="w-full bg-surface-container rounded-full h-3 overflow-hidden border border-outline-variant/30">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ease-out ${securityPercent < 40 ? 'bg-error' : securityPercent < 80 ? 'bg-primary' : 'bg-secondary'}`}
                      style={{ width: `${securityPercent}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-on-surface-variant leading-none">
                    <span>Vulnerável (0%)</span>
                    <span className="font-bold text-on-surface">{securityPercent}% Concluído</span>
                    <span>Seguro (100%)</span>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed mt-1">
                    {securityLevel.desc}
                  </p>
                </div>

                {/* Checklist Toggles */}
                <div className="flex flex-col gap-3">
                  {currentChecklist.map(item => (
                    <div 
                      key={item.id} 
                      className={`p-4 bg-white border border-outline-variant rounded-xl transition-all flex items-start gap-4 shadow-2xs ${item.completed ? 'opacity-85 border-secondary-container bg-surface-container-low/10' : ''}`}
                    >
                      <input 
                        type="checkbox" 
                        id={`chk_${item.id}`}
                        checked={item.completed}
                        onChange={() => handleToggleChecklist(item.id)}
                        className="mt-1 w-5 h-5 text-secondary focus:ring-secondary border-outline-variant rounded-md shadow-xs cursor-pointer"
                      >
                      </input>
                      <div className="flex-1 text-left">
                        <label htmlFor={`chk_${item.id}`} className={`font-display font-bold text-sm text-on-surface cursor-pointer select-none ${item.completed ? 'text-secondary font-bold line-through' : ''}`}>
                          {item.title}
                        </label>
                        <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{item.subtitle}</p>
                        
                        {/* Interactive short settings manual shown if not checked to help user do it */}
                        {!item.completed && (
                          <div className={`mt-3 text-[11px] px-3 py-1.5 rounded-lg border w-fit font-sans ${activeTopic === 'whatsapp' ? 'text-primary bg-[#EFF6FF] border-primary-container/30' : (activeTopic === 'pix' ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-blue-700 bg-blue-50 border-blue-200')}`}>
                            Como fazer: {
                              item.id === '2fa' ? 'Configurações > Conta > Confirmação em duas etapas > Ativar.' :
                              item.id === 'biometrics' ? 'Configurações > Privacidade > Bloqueio por impressão digital (ou TouchID/FaceID) > Ativar.' :
                              item.id === 'hide_photo' ? 'Configurações > Privacidade > Foto de perfil > Meus contatos.' :
                              item.id === 'blocks_groups' ? 'Configurações > Privacidade > Grupos > Meus contatos.' :
                              item.id === 'sim_pin' ? 'Ajustes > Celular > PIN do SIM (ou Configurações > Segurança > Bloqueio do chip).' :
                              item.id === 'safe_word' ? 'Defina uma palavra que sirva como código verbal entre seus entes mais amados.' :
                              
                              // Pix guides
                              item.id === 'pix_notif' ? 'Abra o app do seu banco, mude para Notificações e ative o push pop-up p/ Pix.' :
                              item.id === 'pix_statement' ? 'Ao ver o comprovante de outrem, clique sempre em Voltar no seu banco e acesse Extrato.' :
                              item.id === 'pix_phys_check' ? 'Em restaurantes ou quiosques, sinta a etiqueta de mesa com o dedo para ver se não há sobrefolhas.' :
                              item.id === 'pix_dda' ? 'Procure por DDA (Débito Direto Autorizado) no app do seu banco e clique em Cadastrar/Ativar.' :
                              item.id === 'pix_limits' ? 'Vá em Limites Pix > Período Noturno (20h às 06h) e configure valores baixos limitados.' :

                              // Phishing guides
                              item.id === 'ph_domain' ? 'Verifique a URL na barra de endereços do navegador (certificados de SSL podem mentir sobre a id do site).' :
                              item.id === 'ph_urgency' ? 'Ignore qualquer mensagem alarmante ou promoção que exija decisão imediata em menos de 1 hora.' :
                              item.id === 'ph_sender' ? 'Clique em cima do remetente e analise com atenção se o endereço termina com o portal lícito.' :
                              item.id === 'ph_direct_entry' ? 'Digite o nome do site oficial no Google em vez de clicar em links enviados por e-mail ou SMS.' :
                              'Nenhum banco envia links ou ligará pedindo senhas lógicas, de transação, dados de token ou biometrias.'
                            }
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Share Checklist Button */}
                <div className="flex flex-col gap-2 mt-4 text-center">
                  <button 
                    onClick={() => {
                      const shareTitle = activeTopic === 'whatsapp' ? 'Guia Anti-Golpe WhatsApp' : 'Guia Anti-Golpe Pix & Bancos Digitais';
                      const shareText = `Completei ${completedItemsCount} de ${currentChecklist.length} passos de segurança no ${shareTitle}! Meu nível de proteção é ${securityPercent}%. Faça o seu teste também!`;
                      handleCopy(shareText, 'share_chk');
                    }}
                    className="w-full bg-secondary hover:bg-[#005322] text-white font-display font-medium text-sm py-3.5 px-6 rounded-xl shadow-md active:scale-97 transition-transform flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedText === 'share_chk' ? 'Texto Copiado com sucesso! ✅' : 'Copiar Resultado para Compartilhar'}
                    <Copy className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-on-surface-variant">Compartilhe no grupo de família para conscientizar os mais idosos!</p>
                </div>
              </motion.div>
            )}

            {/* TAB: EMERGENCY (ACTION PLAN AND RECOVERY) */}
            {activeTab === 'emergencia' && (
              <motion.div
                key="emergencia_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div id="emergency_hdr" className="flex flex-col gap-2">
                  <h1 className="font-display font-black text-2xl text-error flex items-center gap-2">
                    <AlertOctagon className="w-7 h-7 text-error fill-error/10" />
                    Fui Vítima! O que fazer AGORA?
                  </h1>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    A velocidade de reação é a diferença entre reter sua conta ou sofrer saques de dinheiro. Siga este plano de resposta cibernética emergencial de imediato:
                  </p>
                </div>

                {/* Emergency Flow Blocks */}
                <div className="flex flex-col gap-5">
                  
                  {/* Step 1: Mail Copy template */}
                  <div className="bg-white p-5 rounded-2xl border border-outline-variant flex flex-col gap-3 shadow-xs">
                    <span className="bg-error/10 text-error font-display font-black text-xs px-3 py-1 rounded-full w-fit">PASSO 1: CANCELAR VIA EMAIL</span>
                    <h3 className="font-bold text-sm text-on-surface">Enviar Email Oficial de Desativação Urgente</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Envie um correio eletrônico rápido de desativação para o suporte do aplicativo no exterior. Isso bloqueia a conta temporariamente impedindo que eles usem o perfil.
                    </p>
                    
                    <div className="bg-surface-container-low p-4 rounded-xl text-xs space-y-2 border border-outline-variant select-all">
                      <p><strong>Destinatário:</strong> support@whatsapp.com</p>
                      <p><strong>Assunto:</strong> Perdido/Roubado: Por favor, desative minha conta</p>
                      <p><strong>Corpo:</strong> Olá, fui vítima de sequestro de conta por estelionatários. Por favor, desative a linha temporariamente. Número com código internacional: +55 (DDD) 9XXXX-XXXX</p>
                    </div>

                    <button 
                      onClick={() => handleCopy('support@whatsapp.com', 'mail_addr')}
                      className="w-fit self-end flex items-center gap-2 border border-outline text-xs px-4 py-2 rounded-lg hover:bg-surface-container-high transition-colors"
                    >
                      {copiedText === 'mail_addr' ? 'Copiado! ✅' : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar Email de Destino
                        </>
                      )}
                    </button>
                    
                    <a 
                      href="mailto:support@whatsapp.com?subject=Perdido/Roubado:%20Por%20favor,%20desative%20minha%20conta&body=Olar,%20fui%20v%C3%ADtima%20de%20clonagem.%2520Por%2520favor%2520desative%2520urgente%2520+55"
                      className="w-full text-center bg-primary hover:bg-opacity-95 text-white font-bold text-xs py-3 rounded-xl mt-1 shadow-sm block"
                    >
                      Enviar mail Automaticamente
                    </a>
                  </div>

                  {/* Step 2: MED Bank Refund system direction */}
                  <div className="bg-white p-5 rounded-2xl border border-outline-variant flex flex-col gap-4 shadow-xs">
                    <span className="bg-error/10 text-error font-display font-black text-xs px-3 py-1 rounded-full w-fit">PASSO 2: PIX DEVOLUÇÃO</span>
                    <h3 className="font-bold text-sm text-on-surface">Acionar o MED (Mecanismo Especial de Devolução)</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Se você ou um familiar enviou dinheiro, use o MED. É uma ferramenta criada pelo Banco Central dedicada para interceptar e devolver transferências oriundas de fraudes.
                    </p>

                    <div className="bg-[#EFF6FF] border border-primary/20 p-3.5 rounded-xl text-xs flex gap-3">
                      <AlertTriangle className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-primary mb-1">Como acionar o MED:</h4>
                        <ol className="list-decimal pl-4 space-y-1 text-on-surface-variant font-medium">
                          <li>Abra o extrato no app do seu banco.</li>
                          <li>Clique no comprovante de envio do PIX.</li>
                          <li>Toque na opção de contestar ou relatar problema.</li>
                          <li>Anexe o BO virtual para que o banco receptor bloqueie e realize o reembolso.</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: BO Virtual Links */}
                  <div className="bg-white p-5 rounded-2xl border border-outline-variant flex flex-col gap-4 shadow-xs">
                    <span className="bg-error/10 text-error font-display font-black text-xs px-3 py-1 rounded-full w-fit">PASSO 3: SEGURANÇA POLICIAL</span>
                    <h3 className="font-bold text-sm text-on-surface">Registrar Boletim de Ocorrência Eletrônico</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      O registro do delito serve como prova legal para que você conteste cobranças e consiga sua restituição financeira rapidamente na agência do banco. Selecione seu estado:
                    </p>

                    <div className="flex flex-col xs:flex-row gap-3">
                      <select 
                        value={selectedState} 
                        onChange={(e) => setSelectedState(e.target.value)}
                        className="flex-1 border border-outline rounded-xl p-3 text-sm focus:ring-primary focus:border-primary cursor-pointer bg-white"
                      >
                        <option value="SP">São Paulo (SP)</option>
                        <option value="RJ">Rio de Janeiro (RJ)</option>
                        <option value="MG">Minas Gerais (MG)</option>
                        <option value="RS">Rio Grande do Sul (RS)</option>
                        <option value="PR">Paraná (PR)</option>
                        <option value="BA">Bahia (BA)</option>
                        <option value="PE">Pernambuco (PE)</option>
                        <option value="DF">Distrito Federal (DF)</option>
                      </select>

                      <a 
                        href={
                          selectedState === 'SP' ? 'https://www.delegaciaeletronica.policiacivil.sp.gov.br/' :
                          selectedState === 'RJ' ? 'https://dedic.pcivil.rj.gov.br/' :
                          selectedState === 'MG' ? 'https://delegaciavirtual.sinesp.gov.br/' :
                          selectedState === 'RS' ? 'https://www.delegaciavirtual.pc.rs.gov.br/' :
                          'https://delegaciavirtual.sinesp.gov.br/'
                        }
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-primary hover:bg-opacity-95 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
                      >
                        Delegacia de {selectedState}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB: QUIZ & SCAM SIMULATOR */}
            {activeTab === 'quiz' && (
              <motion.div
                key="quiz_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div id="quiz_title_header" className="flex flex-col gap-2">
                  <h1 className="font-display font-black text-2xl text-primary flex items-center gap-2">
                    <Award className="w-6 h-6 text-primary" />
                    Simulador Preventivo de Golpes
                  </h1>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Você sabe identificar abordagens maldosas? Leia os diálogos abaixo baseados em golpes reais e teste sua percepção.
                  </p>
                </div>

                {!quizFinished ? (
                  <div className="flex flex-col gap-8">
                    {currentQuizQuestions.map((q, idx) => {
                      const selectedIndex = quizAnswers[q.id];
                      return (
                        <div key={q.id} className="bg-white p-5 rounded-2xl border border-outline-variant shadow-2xs flex flex-col gap-4">
                          <div className="flex justify-between items-center text-xs border-b border-outline-variant pb-3 mb-1">
                            <span className="font-bold text-primary font-display uppercase tracking-widest">Caso {idx + 1} de {currentQuizQuestions.length}</span>
                            <span className="bg-primary-container/30 text-primary font-bold px-2 py-0.5 rounded-full">
                              +{q.points} pts
                            </span>
                          </div>

                          {/* Scammer Speech Box */}
                          <div className="bg-[#e5ddd5] rounded-xl p-4 border border-outline-variant/40">
                            <div className="bg-white p-3.5 rounded-xl text-xs max-w-[90%] border border-neutral-300 flex flex-col gap-1.5 shadow-2xs">
                              <span className="font-bold text-tertiary font-display text-[11px] block">{q.senderName}</span>
                              <p className="text-on-surface font-medium sm:text-xs text-left leading-relaxed">
                                {q.messageText}
                              </p>
                            </div>
                          </div>

                          {/* Options Block */}
                          <div className="flex flex-col gap-2.5 mt-2">
                            {q.options.map((opt, oIdx) => {
                              const isChecked = selectedIndex === oIdx;
                              return (
                                <button
                                  key={oIdx}
                                  id={`quiz_opt_${q.id}_${oIdx}`}
                                  onClick={() => handleQuizAnswer(q.id, oIdx)}
                                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 active:scale-99 ${isChecked ? 'bg-primary border-primary text-white font-semibold shadow-xs' : 'bg-surface hover:bg-surface-container border-outline-variant/60'}`}
                                >
                                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold font-display flex-shrink-0 border mt-0.5 ${isChecked ? 'bg-white text-primary border-white' : 'bg-white text-on-surface-variant border-outline-variant'}`}>
                                    {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <span className="leading-tight pt-0.5">{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanatory bubble visible immediately if answered */}
                          {selectedIndex !== undefined && (
                            <div className={`p-4 rounded-xl text-xs mt-1 border ${q.options[selectedIndex].isCorrect ? 'bg-secondary-container/20 border-secondary text-secondary-container' : 'bg-[#FFF5F5] border-error/30 text-[#93000a]'}`}>
                              <p className="font-bold uppercase font-display tracking-widest text-[10px] mb-1">
                                {q.options[selectedIndex].isCorrect ? 'Resposta Correta! ✨' : 'Cuidado, Perigoso! 🔴'}
                              </p>
                              <p className="leading-relaxed font-medium text-on-surface">
                                {q.options[selectedIndex].explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <button
                      onClick={handleFinishQuiz}
                      disabled={Object.keys(quizAnswers).length < currentQuizQuestions.length}
                      className={`w-full font-display font-bold py-4 rounded-xl transition-all shadow-md active:scale-97 text-base ${Object.keys(quizAnswers).length < currentQuizQuestions.length ? 'bg-surface-container border-outline-variant text-on-surface-variant/40 cursor-not-allowed border' : 'bg-primary text-white hover:bg-opacity-95 cursor-pointer'}`}
                    >
                      Ver Resultados Finais
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-md flex flex-col items-center text-center gap-6 py-10 leading-relaxed">
                    <div className="bg-primary/10 text-primary p-4 rounded-full">
                      <Award className="w-12 h-12" />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h2 className="font-display font-black text-2xl text-on-surface">Treinamento Concluído!</h2>
                      <p className="text-sm text-on-surface-variant">Confira sua pontuação de segurança final contra fraudes eletrônicas:</p>
                    </div>

                    {/* Final quiz outcome visualization */}
                    <div className="my-2 bg-surface p-5 rounded-2xl border border-outline-variant w-full max-w-sm flex items-center justify-between">
                      <div className="text-left">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant font-display block">Sua Pontuação:</span>
                        <span className="font-display font-black text-3xl text-primary">{quizScore} / 55 <span className="text-sm font-semibold text-on-surface-variant">pontos</span></span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant font-display block">Perfil de percepção:</span>
                        <span className={`text-sm font-bold block ${quizScore >= 40 ? 'text-secondary' : quizScore >= 20 ? 'text-primary' : 'text-error'}`}>
                          {quizScore >= 40 ? 'Protetor Blindado 🛡️' : quizScore >= 20 ? 'Vigilante Moderado' : 'Alvo Vulnerável 🚨'}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-on-surface-variant leading-relaxed max-w-md">
                      {quizScore >= 40 ? 'Excepcional! Você demonstra conhecimento analítico afiado sobre proteção cibernética familiar e engenharia social.' : 'Atenção. Você ainda pode confundir transações maliciosas com conversas normais. Releia os Capítulos 1 e 2 para maior fixação.'}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-4">
                      <button 
                        onClick={handleResetQuiz}
                        className="flex-1 border-2 border-outline hover:bg-surface-container font-bold py-3.5 rounded-xl transition-colors text-xs text-on-surface"
                      >
                        Refazer Testes
                      </button>
                      <button 
                        onClick={() => handleChapterSelect(2)}
                        className="flex-1 bg-primary hover:bg-opacity-95 text-white font-bold py-3.5 rounded-xl shadow-xs text-xs text-center"
                      >
                        Revisar Capítulo 2
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'privacidade' && (
              <motion.div
                key="privacidade_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <PrivacyPolicy onBack={() => {
                  setActiveTab('inicio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} />
              </motion.div>
            )}

            {activeTab === 'termos' && (
              <motion.div
                key="termos_tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <TermsOfUse onBack={() => {
                  setActiveTab('inicio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} />
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Rodapé Dinâmico com links de termos e privacidade */}
        <footer className="w-full mt-auto py-10 px-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl text-center text-xs font-semibold text-slate-400 font-sans">
          <span>© 2026 Escola Digital. Todos os direitos reservados.</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab('privacidade');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-primary transition-all cursor-pointer hover:underline"
              id="footer_link_privacy"
            >
              Política de Privacidade
            </button>
            <span className="text-slate-200">•</span>
            <button
              onClick={() => {
                setActiveTab('termos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-primary transition-all cursor-pointer hover:underline"
              id="footer_link_terms"
            >
              Termos de Uso
            </button>
          </div>
        </footer>
      </main>

      {/* Persistent Bottom Mobile Navigation Bar */}
      <nav id="bottom_nav_bar" className="fixed bottom-0 left-0 right-0 z-40 bg-surface border-t border-outline-variant h-[72px] shadow-lg flex justify-around items-center px-2 select-none md:hidden">
        
        {/* Navigation Indicator Início */}
        <button 
          id="btn_tab_inicio"
          onClick={() => setActiveTab('inicio')}
          className={`flex-1 flex flex-col items-center justify-center py-2 text-center transition-all ${activeTab === 'inicio' ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <div className={`p-1 rounded-full mb-0.5 ${activeTab === 'inicio' ? 'bg-primary/10' : ''}`}>
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-[10px] tracking-wide">Início</span>
        </button>

        {/* Navigation Indicator Cursos */}
        <button 
          id="btn_tab_capitulos"
          onClick={() => {
            setActiveTab('capitulos');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex-1 flex flex-col items-center justify-center py-2 text-center transition-all ${activeTab === 'capitulos' ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <div className={`p-1 rounded-full mb-0.5 ${activeTab === 'capitulos' ? 'bg-primary/10' : ''}`}>
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-[10px] tracking-wide">Cursos</span>
        </button>

        {/* Navigation Indicator Checklist */}
        <button 
          id="btn_tab_checklist"
          onClick={() => setActiveTab('checklist')}
          className={`flex-1 flex flex-col items-center justify-center py-2 text-center transition-all ${activeTab === 'checklist' ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <div className={`p-1 rounded-full mb-0.5 ${activeTab === 'checklist' ? 'bg-primary/10' : ''}`}>
            <CheckSquare className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-[10px] tracking-wide">Checklist</span>
        </button>

        {/* Navigation Indicator Simulador (Quiz) */}
        <button 
          id="btn_tab_quiz"
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 flex flex-col items-center justify-center py-2 text-center transition-all ${activeTab === 'quiz' ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <div className={`p-1 rounded-full mb-0.5 ${activeTab === 'quiz' ? 'bg-primary/10' : ''}`}>
            <Award className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-[10px] tracking-wide">Simulador</span>
        </button>

        {/* Navigation Indicator Emergência */}
        <button 
          id="btn_tab_emergencia"
          onClick={() => setActiveTab('emergencia')}
          className={`flex-1 flex flex-col items-center justify-center py-2 text-center transition-all ${activeTab === 'emergencia' ? 'text-error' : 'text-on-surface-variant'}`}
        >
          <div className={`p-1 rounded-full mb-0.5 ${activeTab === 'emergencia' ? 'bg-error-container/20' : ''}`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-[10px] tracking-wide">Emergência</span>
        </button>

      </nav>

      {/* Global TTS Audio Controls */}
      <AnimatePresence>
        {isReading && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-[84px] md:bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[500px] bg-slate-900 text-white rounded-2xl shadow-[0_10px_30px_max(0px,rgba(0,0,0,0.4))] border border-slate-700 z-50 p-4 font-sans max-w-[calc(100vw-32px)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-4">
                  <button onClick={() => skipAudio(-1)} className="p-2 sm:p-3 hover:bg-slate-800 rounded-full flex flex-col items-center gap-1 transition-colors text-[10px] sm:text-xs">
                    <span className="text-xl">⏮️</span>
                    <span className="text-slate-400">Anterior</span>
                  </button>
                  <button onClick={toggleReading} className="p-3 sm:p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl flex flex-col items-center gap-1 transition-colors text-[10px] sm:text-xs font-bold border border-slate-700">
                    <span className="text-2xl">{isPaused ? '▶️' : '⏸️'}</span>
                    <span>{isPaused ? 'Continuar' : 'Pausar'}</span>
                  </button>
                  <button onClick={() => skipAudio(1)} className="p-2 sm:p-3 hover:bg-slate-800 rounded-full flex flex-col items-center gap-1 transition-colors text-[10px] sm:text-xs">
                    <span className="text-xl">⏭️</span>
                    <span className="text-slate-400">Próximo</span>
                  </button>
                </div>
                
                <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
                  <span className="text-xl text-slate-400">🔊</span>
                  <div className="text-sm font-bold text-slate-300 min-w-[32px] text-right">{audioRate.toFixed(1)}x</div>
                </div>

                <button onClick={stopReading} className="absolute -top-3 -right-3 w-8 h-8 bg-slate-800 border border-slate-600 rounded-full flex items-center justify-center hover:bg-slate-700 text-slate-300">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                <span className="text-xs text-slate-400 font-medium">Velocidade:</span>
                <div className="flex gap-2">
                  {[0.7, 0.9, 1.0].map(v => (
                    <button 
                      key={v}
                      onClick={() => changeAudioRate(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                        audioRate === v 
                          ? 'bg-blue-600 text-white border-blue-500 shadow-inner' 
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {v.toFixed(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finished Reading Modal */}
      <AnimatePresence>
        {readingFinished && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100 text-center"
            >
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-black text-slate-900 mb-2 font-display">Leitura concluída!</h3>
              <p className="text-slate-600 mb-8">Você terminou de ouvir esta aula. Deseja marcá-la como concluída e avançar?</p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    setReadingFinished(false);
                    handleAdvanceModule();
                  }}
                  className="w-full py-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold transition-colors"
                >
                  Sim, marcar e continuar
                </button>
                <button 
                  onClick={() => setReadingFinished(false)}
                  className="w-full py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                >
                  Ainda não
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        courseTitle={activeCourse?.title || ''}
        userName={userName}
        moduleCount={activeCourse?.modules.length || 0}
      />

      <WhatsAppButton 
        isPracticeMode={isPracticeMode}
        activeCourse={activeCourse}
        activeModuleId={activeModuleId}
      />

    </div>
  );
}

// Custom Icons since we need specific shapes
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
