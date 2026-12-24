'use client'

import { motion } from 'framer-motion'
import {
  Sparkles,
  Layers,
  Cpu,
  Database,
  Server,
  ShieldCheck,
  TrendingUp,
  Zap,
  Code2,
  Braces,
  Terminal,
  Compass,
  PenTool,
  GitBranch,
} from 'lucide-react'

/**
 * Animated cover artwork for portfolio blog cards and article hero banners.
 * Replaces static cover images with smooth, 60fps Framer Motion + SVG visuals.
 */
export default function BlogAnimatedCover({ blogId, slug, variant = 'card' }) {
  const isHero = variant === 'hero'
  const resolvedId =
    blogId ??
    (slug === 'when-ai-builds-everything-design-makes-it-different'
      ? 1
      : slug === 'if-ai-can-build-your-frontend-what-makes-you-valuable'
        ? 2
        : slug === 'your-current-skills-might-not-be-enough-for-tomorrow'
          ? 3
          : slug === 'top-10-javascript-concepts-every-beginner-must-know'
            ? 4
            : 5)

  return (
    <div
      className={`relative w-full overflow-hidden select-none bg-[#070709] ${
        isHero ? 'h-full min-h-[280px]' : 'h-[200px]'
      }`}
    >
      {resolvedId === 1 && <SceneAiDesign isHero={isHero} />}
      {resolvedId === 2 && <SceneAiFrontend isHero={isHero} />}
      {resolvedId === 3 && <SceneSkillsTomorrow isHero={isHero} />}
      {resolvedId === 4 && <SceneJavaScript isHero={isHero} />}
      {resolvedId === 5 && <SceneFrontend2025 isHero={isHero} />}

      {/* Subtle top-to-bottom vignette for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  1. When AI Builds Everything, Design Makes It Different                   */
/* -------------------------------------------------------------------------- */
function SceneAiDesign({ isHero }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(250,204,21,0.12),_transparent_55%),#07070a]">
      {/* Animated architectural dot grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251, 191, 36, 0.45) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Glowing rotating orbital ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute w-64 h-64 rounded-full border border-amber-400/15 border-dashed"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute w-44 h-44 rounded-full border border-yellow-300/20"
      />

      {/* Animated Bezier Curve SVG */}
      <svg
        viewBox="0 0 400 200"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="goldCurve" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#fde047" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 20 155 C 110 40, 210 175, 380 45"
          fill="none"
          stroke="url(#goldCurve)"
          strokeWidth="2"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 10 120 Q 190 20 390 135"
          fill="none"
          stroke="rgba(253, 224, 71, 0.25)"
          strokeWidth="1.2"
          initial={{ pathLength: 0.2, opacity: 0.3 }}
          animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.25, 0.7, 0.25] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Main Layout Composition */}
      <div
        className={`relative z-10 flex items-center justify-between w-full px-5 ${
          isHero ? 'max-w-3xl gap-8' : 'gap-3'
        }`}
      >
        {/* Left: Glassmorphic Design Card */}
        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`rounded-xl border border-amber-300/25 bg-white/[0.05] backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.18)] ${
            isHero ? 'p-5 w-72' : 'p-3 w-48'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-amber-400/20 text-amber-300">
              <PenTool size={12} />
            </span>
            <span className="text-[10px] uppercase tracking-wider text-amber-200/80 font-semibold">
              Human Craft
            </span>
          </div>
          <p
            className={`font-bold leading-snug text-white ${
              isHero ? 'text-base' : 'text-[11px]'
            }`}
          >
            AI builds fast.{' '}
            <span className="text-amber-300">Design makes it unforgettable.</span>
          </p>
          {/* Animated shimmer bar */}
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              animate={{ x: ['-100%', '150%'] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-transparent"
            />
          </div>
        </motion.div>

        {/* Right: Floating Design Tokens */}
        <div className="flex flex-col gap-2 items-end">
          {[
            { label: 'Creativity', icon: Sparkles, delay: 0 },
            { label: 'Empathy', icon: Compass, delay: 0.4 },
            { label: 'Intentional UI', icon: Layers, delay: 0.8 },
          ].map(({ label, icon: Icon, delay }) => (
            <motion.div
              key={label}
              animate={{ y: [0, -4, 0], opacity: [0.8, 1, 0.8] }}
              transition={{
                duration: 3.4,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-black/60 backdrop-blur-sm text-amber-100 shadow-sm ${
                isHero ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-1 text-[10px]'
              }`}
            >
              <Icon size={isHero ? 13 : 10} className="text-amber-300" />
              <span className="font-medium">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  2. If AI Can Build Your Frontend, What Exactly Makes You Valuable?        */
/* -------------------------------------------------------------------------- */
function SceneAiFrontend({ isHero }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,_rgba(56,189,248,0.18),_transparent_55%),radial-gradient(circle_at_80%_85%,_rgba(245,158,11,0.16),_transparent_50%),#060911]">
      {/* Subtle isometric-style grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Animated SVG data streams */}
      <svg
        viewBox="0 0 400 200"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 60 155 L 145 155 L 175 105 L 225 105 L 255 55 L 340 55"
          fill="none"
          stroke="rgba(56, 189, 248, 0.45)"
          strokeWidth="1.8"
          strokeDasharray="8 6"
          animate={{ strokeDashoffset: [0, -56] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 55 55 L 140 55 L 175 105 L 235 105 L 265 155 L 345 155"
          fill="none"
          stroke="rgba(251, 191, 36, 0.45)"
          strokeWidth="1.8"
          strokeDasharray="8 6"
          animate={{ strokeDashoffset: [0, 56] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Architecture Stack */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center w-full px-4 ${
          isHero ? 'gap-4 max-w-2xl' : 'gap-2.5'
        }`}
      >
        {/* Top Layer: Auto-generated UI */}
        <motion.div
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-950/50 backdrop-blur-md text-sky-200 ${
            isHero ? 'px-4 py-2 text-xs' : 'px-3 py-1 text-[10px]'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono">UI Layer · AI Generated</span>
        </motion.div>

        {/* Center Core: Deep Engineering */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className={`flex items-center gap-2.5 rounded-xl border border-amber-400/40 bg-black/75 backdrop-blur-md shadow-[0_0_24px_rgba(245,158,11,0.25)] ${
            isHero ? 'px-5 py-3' : 'px-3.5 py-2'
          }`}
        >
          <Cpu size={isHero ? 20 : 15} className="text-amber-300 shrink-0" />
          <div>
            <div
              className={`font-bold text-white leading-tight ${
                isHero ? 'text-sm' : 'text-[11px]'
              }`}
            >
              System Design & Architecture
            </div>
            <div
              className={`text-amber-300/85 font-mono ${
                isHero ? 'text-xs' : 'text-[9px]'
              }`}
            >
              Scale · Reliability · Security
            </div>
          </div>
        </motion.div>

        {/* Bottom Nodes: Backend Pillars */}
        <div className="flex items-center gap-2">
          {[
            { label: 'APIs', icon: Server },
            { label: 'Database', icon: Database },
            { label: 'Auth', icon: ShieldCheck },
          ].map(({ label, icon: Icon }, i) => (
            <motion.div
              key={label}
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{
                duration: 2.2,
                delay: i * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] text-gray-200 ${
                isHero ? 'px-3 py-1.5 text-xs' : 'px-2 py-1 text-[10px]'
              }`}
            >
              <Icon size={isHero ? 13 : 10} className="text-sky-300" />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  3. Your Current Skills Might Not Be Enough for Tomorrow.                  */
/* -------------------------------------------------------------------------- */
function SceneSkillsTomorrow({ isHero }) {
  const bars = [35, 52, 68, 86, 100]

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.18),_transparent_60%),#080705]">
      {/* Circuit trace lines */}
      <svg
        viewBox="0 0 400 200"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0 40 H 95 L 125 70 H 275 L 305 40 H 400"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.2"
          strokeDasharray="10 10"
          animate={{ strokeDashoffset: [0, -40] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 0 165 H 110 L 140 135 H 260 L 290 165 H 400"
          fill="none"
          stroke="#fde047"
          strokeWidth="1.2"
          strokeDasharray="10 10"
          animate={{ strokeDashoffset: [0, 40] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Center Glass HUD */}
      <motion.div
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative z-10 rounded-xl border border-amber-400/35 bg-black/70 backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.2)] flex items-center justify-between ${
          isHero ? 'w-[440px] p-5 gap-6' : 'w-[86%] p-3.5 gap-3'
        }`}
      >
        {/* Left: Trajectory text */}
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-amber-300 text-[10px] font-semibold uppercase tracking-wider mb-1">
            <TrendingUp size={12} />
            <span>Skill Evolution</span>
          </div>
          <div
            className={`font-bold text-white leading-snug ${
              isHero ? 'text-base' : 'text-xs'
            }`}
          >
            Syntax &rarr; Systems &rarr;{' '}
            <span className="text-amber-300">AI Leverage</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded bg-amber-400/15 border border-amber-400/30 px-1.5 py-0.5 text-[9px] text-amber-200 font-mono">
              <Zap size={9} /> Adapt Fast
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-gray-200 font-mono">
              2026+
            </span>
          </div>
        </div>

        {/* Right: Animated rising bars */}
        <div
          className={`flex items-end gap-1.5 shrink-0 ${
            isHero ? 'h-20' : 'h-14'
          }`}
        >
          {bars.map((height, idx) => (
            <motion.div
              key={idx}
              initial={{ height: `${height * 0.6}%` }}
              animate={{
                height: [`${height * 0.6}%`, `${height}%`, `${height * 0.7}%`],
              }}
              transition={{
                duration: 2.2,
                delay: idx * 0.18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`rounded-t-sm ${
                isHero ? 'w-3' : 'w-2'
              } ${
                idx === bars.length - 1
                  ? 'bg-gradient-to-t from-amber-500 to-yellow-300 shadow-[0_0_10px_rgba(253,224,71,0.6)]'
                  : 'bg-amber-400/45'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  4. Top 10 JavaScript Concepts Every Beginner Must Know                    */
/* -------------------------------------------------------------------------- */
function SceneJavaScript({ isHero }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_30%,_rgba(250,204,21,0.2),_transparent_55%),#09090b]">
      {/* Animated pulsing rings */}
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-52 h-52 rounded-full border border-yellow-400/25"
      />

      <div
        className={`relative z-10 flex items-center justify-center gap-4 px-4 ${
          isHero ? 'scale-110' : ''
        }`}
      >
        {/* JS Badge */}
        <motion.div
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 rounded-xl bg-yellow-400 text-black font-black text-2xl flex items-end justify-end p-2 shadow-[0_0_24px_rgba(250,204,21,0.4)]"
        >
          JS
        </motion.div>

        {/* Code snippet card */}
        <div className="rounded-xl border border-yellow-400/25 bg-black/75 backdrop-blur-md p-3 font-mono text-[10px] text-yellow-100/90 space-y-1 shadow-lg">
          <div className="flex items-center gap-1.5 text-yellow-300 font-semibold">
            <Braces size={12} />
            <span>Core Concepts</span>
          </div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="text-gray-300"
          >
            async / await · closures
          </motion.div>
          <div className="text-amber-300/80">eventLoop.run()</div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  5. The State of Frontend Development in 2025                              */
/* -------------------------------------------------------------------------- */
function SceneFrontend2025({ isHero }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_75%_25%,_rgba(168,85,247,0.22),_transparent_55%),radial-gradient(circle_at_25%_80%,_rgba(56,189,248,0.18),_transparent_55%),#07070c]">
      <div
        className={`relative z-10 flex flex-col items-center gap-2.5 ${
          isHero ? 'scale-110' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          {[
            { label: 'RSC', icon: Code2, delay: 0 },
            { label: 'Motion', icon: Sparkles, delay: 0.3 },
            { label: 'Edge', icon: GitBranch, delay: 0.6 },
          ].map(({ label, icon: Icon, delay }) => (
            <motion.div
              key={label}
              animate={{ y: [-3, 3, -3] }}
              transition={{
                duration: 3,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-white/[0.06] backdrop-blur-md px-2.5 py-1.5 text-[11px] font-medium text-purple-100 shadow"
            >
              <Icon size={12} className="text-sky-300" />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="flex items-center gap-2 rounded-full border border-sky-400/30 bg-black/70 px-3.5 py-1 text-[10px] font-mono text-sky-200"
        >
          <Terminal size={11} className="text-purple-300" />
          <span>Next-Gen Frontend Stack</span>
        </motion.div>
      </div>
    </div>
  )
}
