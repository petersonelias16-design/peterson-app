import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Sparkles, Target, Zap, BarChart3, Brain, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { QUESTIONS, PROFILES } from './constants';
import { Profile } from './types';

// Quiz Component
export default function App() {
  const [step, setStep] = useState<'landing' | 'onboarding_rating' | 'onboarding_info' | 'quiz' | 'results'>('landing');
  const [contentRating, setContentRating] = useState<number | null>(null);
  const [userName, setUserName] = useState('');
  const [followerCount, setFollowerCount] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isAnswering, setIsAnswering] = useState(false);
  const [lastAnsweredIdx, setLastAnsweredIdx] = useState<number | null>(null);

  const profile = useMemo(() => {
    return PROFILES.find(p => score >= p.minScore && score <= p.maxScore) || PROFILES[0];
  }, [score]);

  const handleStart = () => setStep('onboarding_rating');

  const handleRatingComplete = () => {
    if (contentRating !== null) {
      setStep('onboarding_info');
    }
  };

  const handleOnboardingComplete = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim() && followerCount.trim()) {
      setStep('quiz');
    }
  };

  const handleAnswer = async (points: number, idx: number) => {
    if (isAnswering) return;
    setIsAnswering(true);
    setLastAnsweredIdx(idx);
    setScore(prev => prev + points);
    
    // Dopaminergic delay for visual feedback
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setIsAnswering(false);
      setLastAnsweredIdx(null);
    } else {
      setStep('results');
      setIsAnswering(false);
      setLastAnsweredIdx(null);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 10, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -10, filter: 'blur(10px)', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
  };

  const containerVariants = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-5xl mx-auto px-4 md:px-6 pt-12 md:pt-24 pb-20"
          >
            <motion.div variants={containerVariants} initial="initial" animate="animate" className="flex flex-col items-center text-center">
              <motion.p variants={itemVariants} className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 opacity-70">
                Bem-vindo ao Agente Viral
              </motion.p>
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] md:text-xs font-bold mb-6 md:mb-8 tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Diagnóstico de Viralização
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-4xl md:text-7xl font-black tracking-tight mb-6 md:mb-8 text-slate-900 leading-[1.1] px-2">
                Por que seu conteúdo <br className="hidden md:block" />
                <span className="text-blue-600">ainda não explodiu?</span>
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-500 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
                Descubra o nível real do seu perfil e receba um diagnóstico estratégico para dominar o algoritmo em 2026.
              </motion.p>
              
              <motion.button
                variants={itemVariants}
                onClick={handleStart}
                className="group relative inline-flex flex-col items-center w-full md:w-auto px-8 md:px-12 py-5 md:py-6 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(37,99,235,0.3)] uppercase tracking-tight"
              >
                <div className="flex items-center gap-3 text-base md:text-lg">
                  Analisar meu Perfil Agora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
                <span className="text-[8px] md:text-[9px] opacity-70 font-bold tracking-[0.15em] mt-1">
                  Diagnóstico Gratuito • 2 Minutos
                </span>
              </motion.button>
            </motion.div>
            
            <motion.div variants={containerVariants} initial="initial" animate="animate" className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {[
                { icon: Target, title: "Precisão", desc: "Baseado em padrões reais de retenção." },
                { icon: Zap, title: "Gatilhos", desc: "Identificamos o que falta no seu roteiro." },
                { icon: BarChart3, title: "Dados", desc: "Análise técnica do seu potencial." }
              ].map((item, i) => (
                <motion.div key={i} variants={itemVariants} className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-300 transition-colors group">
                  <item.icon className="w-6 h-6 md:w-8 md:h-8 mb-3 md:mb-4 text-blue-600 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {step === 'onboarding_rating' && (
          <motion.div
            key="onboarding_rating"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-xl mx-auto px-4 md:px-6 pt-12 md:pt-24 pb-20"
          >
            <motion.div variants={containerVariants} initial="initial" animate="animate" className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 shadow-xl p-6 md:p-12">
              <motion.div variants={itemVariants} className="mb-8 md:mb-10">
                <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-4 leading-tight">
                  Sendo honesto, que nota você daria para o seu conteúdo atual? *
                </h2>
                <p className="text-slate-500 text-xs md:text-sm">Sua percepção é o primeiro passo para a evolução.</p>
              </motion.div>

              <motion.div variants={itemVariants} className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 md:gap-3 mb-8 md:mb-10">
                {[0, 1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setContentRating(num)}
                    className={`aspect-square sm:w-16 sm:h-16 rounded-xl border-2 font-black text-lg md:text-xl transition-all duration-200 ${
                      contentRating === num
                        ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-105 md:scale-110'
                        : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </motion.div>

              <div className="flex justify-between items-center mb-8 md:mb-10 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <div className="flex items-center gap-1 md:gap-2">
                  <span role="img" aria-label="starting">🙃</span> Começando
                </div>
                <div className="flex items-center gap-1 md:gap-2">
                  Excelente! <span role="img" aria-label="excellent">😁🤩</span>
                </div>
              </div>

              <motion.button
                variants={itemVariants}
                onClick={handleRatingComplete}
                disabled={contentRating === null}
                className={`w-full py-4 md:py-5 font-black rounded-2xl transition-all flex items-center justify-center gap-3 uppercase tracking-tight group ${
                  contentRating !== null
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                OK
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <p className="text-center mt-4 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                Toque para avançar
              </p>
            </motion.div>
          </motion.div>
        )}

        {step === 'onboarding_info' && (
          <motion.div
            key="onboarding_info"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-xl mx-auto px-4 md:px-6 pt-12 md:pt-24 pb-20"
          >
            <motion.div variants={containerVariants} initial="initial" animate="animate" className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 shadow-xl p-6 md:p-12">
              <motion.div variants={itemVariants} className="mb-6 md:mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg shadow-blue-600/20">
                  <Brain className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">Quase lá...</h2>
                <p className="text-slate-500 text-sm md:font-medium">Precisamos de alguns detalhes para personalizar seu diagnóstico.</p>
              </motion.div>

              <form onSubmit={handleOnboardingComplete} className="space-y-4 md:space-y-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">
                    Qual é seu nome?
                  </label>
                  <input
                    required
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Ex: João Silva"
                    className="w-full px-5 md:px-6 py-3.5 md:py-4 bg-slate-50 border-2 border-slate-100 rounded-xl md:rounded-2xl focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300 text-sm md:text-base"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">
                    Quantos seguidores você tem?
                  </label>
                  <input
                    required
                    type="text"
                    value={followerCount}
                    onChange={(e) => setFollowerCount(e.target.value)}
                    placeholder="Ex: 1.500 ou 50k"
                    className="w-full px-5 md:px-6 py-3.5 md:py-4 bg-slate-50 border-2 border-slate-100 rounded-xl md:rounded-2xl focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300 text-sm md:text-base"
                  />
                </motion.div>

                <motion.button
                  variants={itemVariants}
                  type="submit"
                  className="w-full py-4 md:py-5 bg-blue-600 text-white font-black rounded-xl md:rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3 uppercase tracking-tight group text-sm md:text-base"
                >
                  Continuar para o Diagnóstico
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key={`quiz-${currentQuestion}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-2xl mx-auto px-4 md:px-6 pt-12 md:pt-24 pb-20"
          >
            <div className="mb-8 md:mb-12 relative">
              <div className="flex justify-between items-end mb-3 md:mb-4">
                <motion.span 
                  key={`step-${currentQuestion}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[10px] md:text-xs font-bold text-blue-600 uppercase tracking-widest"
                >
                  Passo {currentQuestion + 1} de {QUESTIONS.length}
                </motion.span>
                <motion.span 
                  key={`perc-${currentQuestion}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs md:text-sm text-slate-400 font-mono font-bold"
                >
                  {Math.round(((currentQuestion + 1) / QUESTIONS.length) * 100)}%
                </motion.span>
              </div>
              <div className="h-1.5 md:h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-600"
                  initial={{ width: `${(currentQuestion / QUESTIONS.length) * 100}%` }}
                  animate={{ 
                    width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`,
                    backgroundColor: isAnswering ? "#3b82f6" : "#2563eb"
                  }}
                  transition={{ type: "spring", stiffness: 50, damping: 15 }}
                />
              </div>

              {/* Dopamine Flash */}
              <AnimatePresence>
                {isAnswering && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.2 }}
                    exit={{ opacity: 0, scale: 1.5 }}
                    className="absolute inset-0 bg-blue-400/10 blur-xl rounded-full pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </div>

            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-black mb-8 md:mb-10 leading-tight text-slate-900"
            >
              {QUESTIONS[currentQuestion].text}
            </motion.h2>

            <motion.div 
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="space-y-3 md:space-y-4"
            >
              {QUESTIONS[currentQuestion].options.map((option, idx) => (
                <motion.button
                  key={idx}
                  variants={itemVariants}
                  whileHover={!isAnswering ? { scale: 1.01, x: 5 } : {}}
                  whileTap={!isAnswering ? { scale: 0.98 } : {}}
                  onClick={() => handleAnswer(option.points, idx)}
                  disabled={isAnswering}
                  className={`w-full p-5 md:p-6 text-left rounded-xl md:rounded-2xl border-2 transition-all duration-300 group flex items-center justify-between gap-4 ${
                    lastAnsweredIdx === idx 
                      ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-[1.01]' 
                      : isAnswering 
                        ? 'border-slate-100 bg-slate-50 opacity-40' 
                        : 'border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50'
                  }`}
                >
                  <span className={`font-medium text-sm md:text-base transition-colors flex-1 ${
                    lastAnsweredIdx === idx ? 'text-white' : 'text-slate-600 group-hover:text-blue-900'
                  }`}>
                    {option.text}
                  </span>
                  <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                    lastAnsweredIdx === idx ? 'border-white bg-white' : 'border-slate-200 group-hover:border-blue-500'
                  }`}>
                    <motion.div 
                      className={`w-2 md:w-2.5 h-2 md:h-2.5 rounded-full ${lastAnsweredIdx === idx ? 'bg-blue-600' : 'bg-blue-600'}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: lastAnsweredIdx === idx ? 1 : 0 }}
                    />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div
            key="results"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-4xl mx-auto px-4 md:px-6 pt-12 md:pt-24 pb-20"
          >
            <motion.div 
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 shadow-2xl p-6 md:p-16 text-center overflow-hidden relative"
            >
              {/* Celebration Particles - Enhanced */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(window.innerWidth < 768 ? 12 : 24)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      opacity: [0, 1, 1, 0], 
                      scale: [0, 1.5, 1, 0.5],
                      x: (Math.random() - 0.5) * (window.innerWidth < 768 ? 400 : 800),
                      y: (Math.random() - 0.5) * (window.innerWidth < 768 ? 400 : 800),
                      rotate: Math.random() * 360
                    }}
                    transition={{ 
                      duration: window.innerWidth < 768 ? 2 : 3, 
                      delay: 0.2 + (i * 0.05),
                      ease: "easeOut"
                    }}
                    className={`absolute top-1/2 left-1/2 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full ${
                      i % 3 === 0 ? 'bg-blue-400' : i % 3 === 1 ? 'bg-blue-600' : 'bg-blue-200'
                    }`}
                  />
                ))}
              </div>

              <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
              
              <motion.div 
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-8 uppercase tracking-widest"
              >
                <Sparkles className="w-3 h-3" />
                Diagnóstico Concluído
              </motion.div>
              
              <motion.div variants={itemVariants} className="mb-4">
                <h2 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] md:text-sm">
                  {userName}, seu Nível de Viralização:
                </h2>
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.3 }}
                  className="text-5xl md:text-8xl font-black text-blue-600 mt-2 tracking-tighter"
                >
                  {profile.name}
                </motion.div>
              </motion.div>
              
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-2">
                {profile.diagnosis}
              </motion.p>

              <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-left mb-12 md:mb-16">
                <motion.div 
                  variants={itemVariants} 
                  className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-blue-50 border border-blue-100 shadow-inner"
                >
                  <h3 className="text-blue-700 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4 md:mb-6 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Pontos Fortes
                  </h3>
                  <ul className="space-y-3 md:space-y-4">
                    {profile.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700 font-medium text-sm md:text-base">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div 
                  variants={itemVariants} 
                  className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-slate-50 border border-slate-200 shadow-inner"
                >
                  <h3 className="text-slate-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4 md:mb-6 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Plano de Ação
                  </h3>
                  <ul className="space-y-3 md:space-y-4">
                    {profile.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 font-medium text-sm md:text-base">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="relative px-2"
              >
                <div className="absolute -inset-4 bg-blue-600/20 blur-2xl rounded-full animate-pulse" />
                <motion.a
                  href="https://pay.kiwify.com.br/CVCB0UG"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-flex flex-col items-center w-full md:w-auto px-6 md:px-12 py-6 md:py-8 bg-blue-600 text-white font-black rounded-2xl md:rounded-[2rem] hover:bg-blue-700 transition-all duration-300 shadow-[0_20px_50px_rgba(37,99,235,0.4)] uppercase tracking-tight"
                >
                  <div className="flex items-center gap-3 md:gap-4 text-lg md:text-2xl">
                    🚀 DESBLOQUEIE O AGENTE VIRAL
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-[8px] md:text-[10px] font-bold tracking-[0.2em] text-blue-100/80">
                    <Lock className="w-3 h-3" /> ACESSO IMEDIATO • MÉTODO VALIDADO
                  </div>
                </motion.a>
                <div className="mt-6 md:mt-8 flex flex-col items-center gap-3">
                  <div className="px-4 py-2 bg-red-50 border border-red-100 rounded-full flex items-center gap-2 md:gap-3 shadow-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                    </span>
                    <p className="text-red-600 text-[9px] md:text-[11px] font-black uppercase tracking-[0.15em]">
                      Apenas 7 vagas restantes para esta turma
                    </p>
                  </div>
                  <p className="text-slate-400 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] opacity-60">
                    Sua oferta expira em breve
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
