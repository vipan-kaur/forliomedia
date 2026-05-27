// import React, { useState, useEffect, useRef } from 'react';
// import { motion, useScroll, useSpring, AnimatePresence, useInView } from 'framer-motion';
// import {
//   ArrowUpRight,
//   Menu,
//   X,
//   ChevronRight,
//   TrendingUp,
//   Users,
//   Briefcase,
//   Sparkles,
//   Star,
//   Zap,
//   Camera,
//   Globe,
// } from 'lucide-react';
// import { clsx } from 'clsx';
// import { twMerge } from 'tailwind-merge';

// function cn(...inputs) {
//   return twMerge(clsx(inputs));
// }

// // ── Animated Counter ──────────────────────────────────────────────────────────
// function Counter({ target, suffix = '' }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true });
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     if (!isInView) return;
//     let start = 0;
//     const end = parseInt(target);
//     const duration = 1800;
//     const step = Math.ceil(end / (duration / 16));
//     const timer = setInterval(() => {
//       start += step;
//       if (start >= end) { setCount(end); clearInterval(timer); }
//       else setCount(start);
//     }, 16);
//     return () => clearInterval(timer);
//   }, [isInView, target]);

//   return <span ref={ref}>{count}{suffix}</span>;
// }

// // ── Marquee ───────────────────────────────────────────────────────────────────
// const brands = ['Tech Burner', 'Audi', 'Layers', 'Skillshare', 'Samsung', 'Dharna', 'MamaEarth', 'Boat', 'Noise', 'Beardo'];

// function Marquee() {
//   const doubled = [...brands, ...brands];
//   return (
//     <div className="overflow-hidden border-y border-yellow-400/30 bg-black py-5">
//       <motion.div
//         className="flex gap-12 whitespace-nowrap"
//         animate={{ x: ['0%', '-50%'] }}
//         transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
//       >
//         {doubled.map((brand, i) => (
//           <span key={i} className="flex items-center gap-4 text-lg font-bold uppercase tracking-widest text-white/60">
//             <Star className="w-4 h-4 text-yellow-400 shrink-0" />
//             {brand}
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// // ── Navbar ────────────────────────────────────────────────────────────────────
// function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 24);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);

//   const links = ['Home', 'Our Story', 'What We Do', 'Our Work', 'Careers'];

//   return (
//     <nav className={cn(
//       'fixed top-0 inset-x-0 z-50 transition-all duration-500 px-6 py-5',
//       scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent'
//     )}>
//       <div className="max-w-7xl mx-auto flex items-center justify-between">
//         {/* Logo */}
//         <div className="text-2xl font-black tracking-tighter text-white">
//           FORLIO<span className="text-yellow-400">.</span>
//         </div>

//         {/* Desktop */}
//         <div className="hidden md:flex items-center gap-8">
//           {links.map(l => (
//             <a key={l} href="#" className="text-sm font-semibold text-white/70 hover:text-yellow-400 transition-colors">
//               {l}
//             </a>
//           ))}
//           <button className="bg-yellow-400 text-black px-6 py-2.5 rounded-full text-sm font-black hover:bg-yellow-300 transition-colors flex items-center gap-2 group">
//             Get In Touch
//             <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//           </button>
//         </div>

//         {/* Mobile toggle */}
//         <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
//           {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//         </button>
//       </div>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             className="absolute top-full inset-x-0 bg-black border-t border-white/10 p-6 flex flex-col gap-5"
//           >
//             {links.map(l => (
//               <a key={l} href="#" className="text-lg font-bold text-white/80">{l}</a>
//             ))}
//             <button className="bg-yellow-400 text-black px-6 py-3 rounded-2xl font-black text-center">Get In Touch</button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// // ── Hero ──────────────────────────────────────────────────────────────────────
// function Hero() {
//   const words = ['Narratives.', 'Partnerships.', 'Standards.'];
//   const [wordIdx, setWordIdx] = useState(0);

//   useEffect(() => {
//     const t = setInterval(() => setWordIdx(i => (i + 1) % words.length), 2600);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <section className="relative min-h-screen flex flex-col justify-center px-6 bg-black overflow-hidden pt-24 pb-12">
//       {/* BG grid */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(234,179,8,0.15),transparent)] pointer-events-none" />
//       <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http%3A//www.w3.org/2000/svg%22 width=%2232%22 height=%2232%22%3E%3Crect width=%221%22 height=%2232%22 x=%2216%22 fill=%22%23fff%22/%3E%3Crect width=%2232%22 height=%221%22 y=%2216%22 fill=%22%23fff%22/%3E%3C/svg%3E')]" />

//       <div className="max-w-7xl mx-auto w-full">
//         {/* Badge */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
//           className="mb-8 inline-flex items-center gap-2 border border-yellow-400/40 bg-yellow-400/10 rounded-full px-4 py-2"
//         >
//           <Zap className="w-4 h-4 text-yellow-400" />
//           <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">India's Top Creator Agency</span>
//         </motion.div>

//         {/* Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
//           className="text-6xl md:text-[6.5rem] font-black text-white tracking-tighter leading-[0.88] mb-6 text-balance"
//         >
//           What <span className="text-yellow-400">Defines</span> Us
//         </motion.h1>

//         {/* Animated word */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
//           className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-10 text-white/40 min-h-[1.2em]"
//         >
//           <AnimatePresence mode="wait">
//             <motion.span
//               key={wordIdx}
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -16 }}
//               transition={{ duration: 0.4 }}
//               className="inline-block"
//             >
//               {words[wordIdx]}
//             </motion.span>
//           </AnimatePresence>
//         </motion.div>

//         <motion.p
//           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
//           className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed"
//         >
//           We craft compelling narratives and build strong, impactful partnerships that set new standards in the Indian creator economy.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
//           className="flex flex-col sm:flex-row gap-4"
//         >
//           <button className="bg-yellow-400 text-black px-10 py-5 rounded-2xl text-lg font-black hover:bg-yellow-300 transition-all flex items-center justify-center gap-2 group">
//             Dive Into Our Culture
//             <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//           </button>
//           <button className="border border-white/20 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-white/5 transition-all">
//             View Our Work
//           </button>
//         </motion.div>
//       </div>

//       {/* Bottom fade */}
//       <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
//     </section>
//   );
// }

// // ── Work Grid ─────────────────────────────────────────────────────────────────
// const workItems = [
//   { title: 'Tech Burner', category: 'Talent Management', bg: 'bg-yellow-400', text: 'text-black' },
//   { title: 'Audi', category: 'Influencer Marketing', bg: 'bg-zinc-900', text: 'text-white' },
//   { title: 'Layers', category: 'Creator-led Business', bg: 'bg-zinc-800', text: 'text-yellow-400' },
//   { title: 'Skillshare', category: 'Influencer Marketing', bg: 'bg-yellow-400/20', text: 'text-white' },
//   { title: 'Dharna', category: 'Talent Management', bg: 'bg-white/5', text: 'text-white' },
//   { title: 'Samsung', category: 'Influencer Marketing', bg: 'bg-zinc-900', text: 'text-yellow-400' },
// ];

// function WorkSection() {
//   return (
//     <section className="py-24 px-6 bg-black">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
//           <div>
//             <span className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-3 block">Portfolio</span>
//             <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">Our High-Impact Work</h2>
//           </div>
//           <button className="flex items-center font-bold text-white/60 hover:text-yellow-400 transition-colors group">
//             View All <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//           {workItems.map((item, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className="group cursor-pointer"
//             >
//               <div className={cn('aspect-[4/5] rounded-3xl overflow-hidden mb-5 relative border border-white/5', item.bg)}>
//                 <div className={cn('absolute inset-0 flex items-center justify-center font-black text-7xl opacity-10 uppercase tracking-tighter', item.text)}>
//                   {item.title}
//                 </div>
//                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                   <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
//                     <ArrowUpRight className="w-8 h-8 text-black" />
//                   </div>
//                 </div>
//               </div>
//               <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
//               <p className="text-white/40 font-semibold">{item.category}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ── Stats ─────────────────────────────────────────────────────────────────────
// function StatsSection() {
//   const stats = [
//     { value: '500', suffix: '+', label: 'Creators Collaborated' },
//     { value: '100', suffix: '+', label: 'Exclusively Managed' },
//     { value: '50', suffix: '+', label: 'Campaigns Executed' },
//   ];

//   return (
//     <section className="py-24 px-6 bg-yellow-400">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
//         {stats.map((s, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, scale: 0.85 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: i * 0.1 }}
//           >
//             <div className="text-7xl md:text-9xl font-black text-black tracking-tighter mb-3">
//               <Counter target={s.value} suffix={s.suffix} />
//             </div>
//             <div className="text-xl font-bold text-black/60 uppercase tracking-widest">{s.label}</div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }

// // ── Services ──────────────────────────────────────────────────────────────────
// const services = [
//   { title: 'Influencer Marketing', desc: 'Step into the realm of unparalleled brand collaborations and transformative campaigns.', icon: TrendingUp },
//   { title: 'Talent Management', desc: 'A sanctuary for creators seeking not just management but a transformative experience.', icon: Users },
//   { title: 'Creator Led Business', desc: 'Embark on a transformative journey of entrepreneurship with Creator Led Brands.', icon: Briefcase },
//   { title: 'Personal Branding', desc: 'We craft narratives that span across various facets of your personality and accomplishments.', icon: Sparkles },
// ];

// function ServicesSection() {
//   return (
//     <section className="py-24 px-6 bg-black">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-20">
//           <span className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-3 block">Services</span>
//           <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">Here's What We Bring<br />to the Table</h2>
//           <p className="text-white/40 text-xl">From Idea to Impact</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
//           {services.map((svc, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className="group bg-zinc-900 border border-white/5 p-8 rounded-3xl hover:border-yellow-400/40 hover:bg-zinc-800 transition-all duration-300"
//             >
//               <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-8 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
//                 <svc.icon className="w-7 h-7 text-yellow-400 group-hover:text-black transition-colors duration-300" />
//               </div>
//               <h3 className="text-xl font-black text-white mb-4">{svc.title}</h3>
//               <p className="text-white/40 leading-relaxed mb-8 text-sm">{svc.desc}</p>
//               <button className="text-yellow-400 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
//                 Know More <ChevronRight className="w-4 h-4" />
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ── CTA Band ──────────────────────────────────────────────────────────────────
// function CTASection() {
//   return (
//     <section className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_120%,rgba(234,179,8,0.2),transparent)] pointer-events-none" />
//       <div className="max-w-4xl mx-auto text-center relative">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//         >
//           <span className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-6 block">Let's Work Together</span>
//           <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-10 leading-[0.9]">
//             Elevate Your Influence<br />with <span className="text-yellow-400">Forlio!</span>
//           </h2>
//           <p className="text-white/50 text-xl mb-12 leading-relaxed">
//             Explore, Collaborate, Innovate, and Achieve new heights in the creator economy.
//           </p>
//           <button className="bg-yellow-400 text-black px-14 py-6 rounded-2xl text-xl font-black inline-flex items-center gap-3 hover:bg-yellow-300 transition-all group">
//             Let's Collaborate
//             <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ── Footer ────────────────────────────────────────────────────────────────────
// function Footer() {
//   return (
//     <footer className="bg-black border-t border-white/10 px-6 pt-20 pb-10">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
//           <div className="max-w-xs">
//             <div className="text-3xl font-black text-white tracking-tighter mb-4">
//               FORLIO<span className="text-yellow-400">.</span>
//             </div>
//             <p className="text-white/40 leading-relaxed mb-8">
//               India's premier influencer marketing and talent management agency. Setting new standards in the creator economy.
//             </p>
//             <div className="flex gap-3">
//               <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:bg-yellow-400 hover:border-yellow-400 hover:text-black text-white/50 transition-all">
//                 <Camera className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:bg-yellow-400 hover:border-yellow-400 hover:text-black text-white/50 transition-all">
//                 <Globe className="w-5 h-5" />
//               </a>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
//             {[
//               { title: 'Company', links: ['Home', 'Our Story', 'Our Work', 'Careers'] },
//               { title: 'Services', links: ['Influencer Marketing', 'Talent Management', 'Creator Business', 'Personal Branding'] },
//               { title: 'Contact', links: ['hello@forlio.media', 'Instagram', 'LinkedIn'] },
//             ].map((col) => (
//               <div key={col.title}>
//                 <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">{col.title}</h4>
//                 <ul className="space-y-3">
//                   {col.links.map(l => (
//                     <li key={l}><a href="#" className="text-white/40 hover:text-yellow-400 font-medium transition-colors text-sm">{l}</a></li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
//           <p className="text-white/30 text-sm">© 2026 Forlio Media. All rights reserved.</p>
//           <div className="flex gap-8">
//             <a href="#" className="text-white/30 hover:text-yellow-400 text-sm font-medium transition-colors">Privacy Policy</a>
//             <a href="#" className="text-white/30 hover:text-yellow-400 text-sm font-medium transition-colors">Terms of Service</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// ── App ───────────────────────────────────────────────────────────────────────

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/navbar';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Whatwedo from './components/whatwedo/whatwedo'
import OurWork from './pages/OurWork';
import Careers from './pages/Careers';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-yellow-200">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/what-we-do" element={<Whatwedo />} />
        <Route path="/our-work" element={<OurWork />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </div>
  );
}