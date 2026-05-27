

import { motion } from "framer-motion"
import heroImg from "../../assets/hero.png"
import infl from "../../assets/influ.png"
import tm from "../../assets/tm.png"
import cl from "../../assets/cl.png"
import pb from "../../assets/pb.png"
import { ArrowUpRight } from "lucide-react"

const items = [
  {
    title: "Influencer Marketing",
  description: "Grow your brand through trusted creator collaborations.",
  detail: "Strategic influencer campaigns designed for reach, trust, and conversions.",
    image: infl,
  },
  {
    title: "Talent Management",
  description: "Manage creators, influencers, and digital talent for impactful brand partnerships.",
  detail: "Structured talent representation with strategic collaborations and professional growth support.",
    image: tm,
  },
  {
    title: "Card Led Business",
  description: "Create impactful business presentations through visually engaging card-based layouts.",
  detail: "Modern card design structure focused on showcasing services, ideas, and brand offerings clearly.",
    image: cl,
  },
  {
    
  title: "Personal Branding",
  description: "Build a strong personal identity that highlights your expertise and values.",
  detail: "Strategic brand positioning designed to grow visibility, credibility, and audience trust.",
 image:pb
  },
  {
    title: "Influencer Marketing",
  description: "Grow your brand through trusted creator collaborations.",
  detail: "Strategic influencer campaigns designed for reach, trust, and conversions.",
    image: infl,
  },
  {
    title: "Talent Management",
  description: "Manage creators, influencers, and digital talent for impactful brand partnerships.",
  detail: "Structured talent representation with strategic collaborations and professional growth support.",
    image: tm,
  },
  {
    title: "Card Led Business",
  description: "Create impactful business presentations through visually engaging card-based layouts.",
  detail: "Modern card design structure focused on showcasing services, ideas, and brand offerings clearly.",
    image: cl,
  },
  {
    
  title: "Personal Branding",
  description: "Build a strong personal identity that highlights your expertise and values.",
  detail: "Strategic brand positioning designed to grow visibility, credibility, and audience trust.",
 image:pb
  }
]

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 80,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const textVariants = {
  offscreen: {
    opacity: 0,
    x: -40,
  },
  onscreen: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: 0.2,
    },
  },
}

const imageVariants = {
  offscreen: {
    opacity: 0,
    scale: 0.85,
  },
  onscreen: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.1,
    },
  },
}

export default function Whatwedo() {
  return (
    <>
    <div className="max-w-6xl mx-auto px-6 py-20 space-y-16">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400 mb-4">What We Do</p>
        <h1 className="text-5xl md:text-6xl font-black text-white">Our services are built to scale creator-first brands.</h1>
      </div>

      <div>
        {items.map((item, i) => (
          <Card key={i} item={item} i={i} />
        ))}
      </div>
    </div>
    <Collab/>
    </>
  )
}

function Card({ item, i }) {
  const isEven = i % 2 === 0

  return (
    <>
    <motion.div
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.25 }}
      variants={cardVariants}
      className={`flex flex-col gap-10 items-center mb-20 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Left content */}
      <motion.div variants={textVariants} className="flex-1">
        <span className="inline-block px-4 py-2 rounded-full bg-yellow-100 text-sm font-semibold text-yellow-700 mb-4">
          Featured
        </span>

        <h2 className="text-4xl font-bold text-yellow-400 mb-4">
          {item.title}
        </h2>

        <p className="text-lg text-white mb-3 leading-relaxed">
          {item.description}
        </p>

        <p className="text-sm text-gray-300">
          {item.detail}
        </p>
      </motion.div>

      {/* Right card */}
      <motion.div
        variants={imageVariants}
        whileHover={{
          scale: 1.05,
          rotate: 2,
        }}
        className="relative w-[320px] h-[420px]"
      >
        <div className="absolute inset-0 bg-yellow-400 rounded-3xl rotate-6" />

        <div className="relative w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden">
          <img
            src={item.image?.src || item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
      
    </motion.div>
     
    </>
  )
}

function Collab() {
  const containerVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.7, ease: "easeOut" },
    }),
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (delay) => ({
      opacity: 1,
      scale: 1,
      transition: { delay, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="relative w-full py-40 px-6 overflow-hidden bg-black"
    >
      {/* Animated gradient background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[480px] h-[240px] bg-gradient-to-br from-yellow-400/20 via-yellow-500/10 to-transparent rounded-3xl blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, -20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 w-[560px] h-[280px] bg-gradient-to-tr from-yellow-400/15 via-yellow-600/5 to-transparent rounded-3xl blur-3xl"
        />
      </div>

      {/* Premium glass morphism card */}
      <div className="w-full relative px-6 md:px-12">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-yellow-600/5 rounded-3xl blur-xl -z-5" />

        <motion.div
          className="relative backdrop-blur-2xl bg-gradient-to-br from-white/5 via-white/3 to-yellow-400/5 border border-white/15 rounded-3xl p-16 shadow-2xl overflow-hidden group w-full"
          whileHover={{ boxShadow: "0 20px 60px rgba(234, 179, 8, 0.2)" }}
          transition={{ duration: 0.4 }}
        >
          {/* Animated border gradient */}
          <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-yellow-400/50 via-transparent to-yellow-400/0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Decorative corner elements */}
          <div className="absolute top-0 right-0 w-40 h-24 bg-yellow-400/5 rounded-2xl blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-56 h-28 bg-yellow-500/5 rounded-2xl blur-3xl -z-10" />

          <div className="relative z-10 w-full text-center">
            {/* Badge */}
            <motion.div custom={0} variants={textVariants} className="mb-8">
              <motion.span
                className="inline-block px-5 py-2.5 rounded-full bg-gradient-to-r from-yellow-400/25 to-yellow-500/15 border border-yellow-400/50 text-xs font-bold uppercase tracking-widest text-yellow-300 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                 Let's Create Magic Together
              </motion.span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              custom={0.1}
              variants={textVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1] bg-clip-text"
            >
              <span className="bg-gradient-to-r from-white via-white to-yellow-200 bg-clip-text text-transparent">
                Elevate Your Influence
              </span>
              <br />
              <motion.span
                className="inline-block bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                with Forlio
              </motion.span>
            </motion.h2>

            {/* Description */}
            <motion.p
              custom={0.2}
              variants={textVariants}
              className="text-lg md:text-xl text-white/70 w-full mb-14 leading-relaxed font-light"
            >
              Transform your brand into a powerhouse. Our team of experts crafts compelling narratives, builds lasting partnerships, and sets new standards in the creator economy.
            </motion.p>

            {/* Buttons */}
            <motion.div
              custom={0.3}
              variants={buttonVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              {/* Primary Button */}
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-4 rounded-2xl font-black text-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 rounded-2xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute inset-0 rounded-2xl shadow-lg shadow-yellow-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{ boxShadow: ["0 0 20px rgba(234, 179, 8, 0.3)", "0 0 40px rgba(234, 179, 8, 0.5)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="relative flex items-center justify-center gap-2 text-black">
                  Let's Collaborate
                  <motion.div
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    whileHover={{ rotate: 45 }}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.div>
                </div>
              </motion.button>

              {/* Secondary Button */}
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border-2 border-transparent hover:border-yellow-400/50 transition-all duration-300 overflow-hidden text-white/90 hover:text-yellow-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/10 to-yellow-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="relative z-10 flex items-center justify-center gap-2">
                  Explore Services
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent rounded-full"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.section>
  );
}