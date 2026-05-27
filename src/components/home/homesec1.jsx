import React, { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import { Zap, ChevronRight, ArrowUpRight } from 'lucide-react';
import ScrollTriggered from '../whatwedo/points';

const Homesec1 = () => {
 const words = ['Narratives.', 'Partnerships.', 'Standards.'];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 bg-transparent overflow-hidden pt-24 pb-12">
      {/* BG grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(234,179,8,0.15),transparent)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http%3A//www.w3.org/2000/svg%22 width=%2232%22 height=%2232%22%3E%3Crect width=%221%22 height=%2232%22 x=%2216%22 fill=%22%23fff%22/%3E%3Crect width=%2232%22 height=%221%22 y=%2216%22 fill=%22%23fff%22/%3E%3C/svg%3E')]" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 border border-yellow-400/40 bg-yellow-400/10 rounded-full px-4 py-2"
        >
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">India's Top Creator Agency</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-[6.5rem] font-black text-white tracking-tighter leading-[0.88] mb-6 text-balance"
        >
          What <span className="text-yellow-400">Defines</span> Us
        </motion.h1>

        {/* Animated word */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-10 text-white/40 min-h-[1.2em]"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIdx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="inline-block"
            >
              {words[wordIdx]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed"
        >
          We craft compelling narratives and build strong, impactful partnerships that set new standards in the Indian creator economy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="bg-yellow-400 text-black px-10 py-5 rounded-2xl text-lg font-black hover:bg-yellow-300 transition-all flex items-center justify-center gap-2 group">
            Dive Into Our Culture
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="border border-white/20 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-white/5 transition-all">
            View Our Work
          </button>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

// ── Work Grid ─────────────────────────────────────────────────────────────────
const workItems = [
  { title: 'Tech Burner', category: 'Talent Management', bg: 'bg-yellow-400', text: 'text-black' },
  { title: 'Audi', category: 'Influencer Marketing', bg: 'bg-zinc-900', text: 'text-white' },
  { title: 'Layers', category: 'Creator-led Business', bg: 'bg-zinc-800', text: 'text-yellow-400' },
  { title: 'Skillshare', category: 'Influencer Marketing', bg: 'bg-yellow-400/20', text: 'text-white' },
  { title: 'Dharna', category: 'Talent Management', bg: 'bg-white/5', text: 'text-white' },
  { title: 'Samsung', category: 'Influencer Marketing', bg: 'bg-zinc-900', text: 'text-yellow-400' },
];

function WorkSection() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-3 block">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">Our High-Impact Work</h2>
          </div>
          <button className="flex items-center font-bold text-white/60 hover:text-yellow-400 transition-colors group">
            View All <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {workItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group cursor-pointer"
            >
              <div className={cn('aspect-[4/5] rounded-3xl overflow-hidden mb-5 relative border border-white/5', item.bg)}>
                <div className={cn('absolute inset-0 flex items-center justify-center font-black text-7xl opacity-10 uppercase tracking-tighter', item.text)}>
                  {item.title}
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-8 h-8 text-black" />
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
              <p className="text-white/40 font-semibold">{item.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    
    </section>
  );
}

export default Homesec1
// export default Homesec1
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
