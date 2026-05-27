// import { motion } from "framer-motion"
// import heroImg from "../../assets/hero.png"

// const items = [
//     {
//         title: "Creative Design",
//         description: "A polished visual card presentation for your brand.",
//         detail: "Balanced layout with a yellow cover and right-side image.",
//         image: heroImg,
//     },
//     {
//         title: "Product Showcase",
//         description: "Image-driven content with meaningful context on the left.",
//         detail: "Bright theme color and clear card alignment.",
//         image: heroImg,
//     },
//     {
//         title: "Brand Story",
//         description: "Use the left panel for headings, text, and quick details.",
//         detail: "The right-side card appears as a premium visual tile.",
//         image: heroImg,
//     },
// ]

// const cardContainerVariants = {
//     offscreen: {
//         opacity: 0,
//         y: 60,
//     },
//     onscreen: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.8,
//             ease: "easeOut",
//         },
//     },
// }

// const textVariants = {
//     offscreen: {
//         opacity: 0,
//         x: -40,
//     },
//     onscreen: {
//         opacity: 1,
//         x: 0,
//         transition: {
//             duration: 0.7,
//             delay: 0.2,
//             ease: "easeOut",
//         },
//     },
// }

// const tagVariants = {
//     offscreen: {
//         opacity: 0,
//         scale: 0.8,
//     },
//     onscreen: {
//         opacity: 1,
//         scale: 1,
//         transition: {
//             duration: 0.5,
//             delay: 0.3,
//             ease: "backOut",
//         },
//     },
// }

// const headingVariants = {
//     offscreen: {
//         opacity: 0,
//         y: 20,
//     },
//     onscreen: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.6,
//             delay: 0.4,
//             ease: "easeOut",
//         },
//     },
// }

// const descriptionVariants = {
//     offscreen: {
//         opacity: 0,
//         y: 15,
//     },
//     onscreen: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.6,
//             delay: 0.5,
//             ease: "easeOut",
//         },
//     },
// }

// const detailVariants = {
//     offscreen: {
//         opacity: 0,
//         y: 10,
//     },
//     onscreen: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.6,
//             delay: 0.6,
//             ease: "easeOut",
//         },
//     },
// }

// const imageVariants = {
//     offscreen: {
//         opacity: 0,
//         scale: 0.9,
//     },
//     onscreen: {
//         opacity: 1,
//         scale: 1,
//         transition: {
//             duration: 0.8,
//             delay: 0.1,
//             ease: "easeOut",
//         },
//     },
// }

// const cardVariants = {
//     offscreen: {
//         y: 300,
//     },
//     onscreen: {
//         y: 50,
//         rotate: -10,
//         transition: {
//             type: "spring",
//             bounce: 0.4,
//             duration: 0.8,
//         },
//     },
// }

// export default function ScrollTriggered() {
//     return (
//         <div className="mx-auto max-w-4xl pb-24 w-full grid gap-10">
           
//             <motion.div
//                 initial="offscreen"
//                 whileInView="onscreen"
//                 viewport={{ amount: 0.8 }}
//                 variants={{
//                     offscreen: {},
//                     onscreen: {
//                         transition: {
//                             staggerChildren: 0.5,
//                         },
//                     },
//                 }}
//             >
//                 {items.map((item, i) => (
                    
//                     <Card item={item} i={i} key={item.title} />
                  
//                 ))}
//             </motion.div>
//         </div>
//     )
// }

// function Card({ item, i }) {
//     const isEven = i % 2 === 0;
//     const containerClasses = `overflow-hidden flex justify-between items-center relative pt-5 -mb-30 gap-10 flex-col ${
//         isEven ? 'md:flex-row' : 'md:flex-row-reverse'
//     }`;

//     return (
//         <motion.div
//             className={`card-container-${i} ${containerClasses}`}
//             variants={cardContainerVariants}
//         >
//             <motion.div className="min-w-0 flex-1" variants={textVariants}>
//                 <motion.div className="inline-block mb-3.5 text-gray-800 bg-yellow-100 px-3.5 py-2 rounded-full text-sm font-bold tracking-wide" variants={tagVariants}>Featured</motion.div>
//                 <motion.h3 className="m-0 text-2xl leading-tight text-gray-900" variants={headingVariants}>{item.title}</motion.h3>
//                 <motion.p className="mt-4.5 mb-0 text-base leading-relaxed text-gray-600" variants={descriptionVariants}>{item.description}</motion.p>
//                 <motion.p className="mt-3 text-sm text-gray-500" variants={detailVariants}>{item.detail}</motion.p>
//             </motion.div>
//             <div className="relative flex justify-center items-center">
//                 <div className="absolute inset-0 bg-yellow-400" style={{ clipPath: `path("M 0 303.5 C 0 292.454 8.995 285.101 20 283.5 L 460 219.5 C 470.085 218.033 480 228.454 480 239.5 L 500 430 C 500 441.046 491.046 450 480 450 L 20 450 C 8.954 450 0 441.046 0 430 Z")` }} />
//                 <motion.div
//                     className="w-72 h-96 flex justify-center items-center rounded-3xl bg-gray-100 shadow-lg transform-gpu"
//                     variants={cardVariants}
//                     whileHover={{
//                         scale: 1.08,
//                         rotate: 2,
//                         transition: { duration: 0.3, ease: "easeOut" }
//                     }}
//                 >
//                     <motion.img
//                         src={item.image}
//                         alt={item.title}
//                         className="w-full h-full object-cover rounded-3xl"
//                         variants={imageVariants}
//                     />
//                 </motion.div>
//             </div>
//         </motion.div>
//     )
// }



import { motion } from "framer-motion"
import heroImg from "../../assets/hero.png"
import infl from "../../assets/influ.png"
import tm from "../../assets/tm.png"
import cl from "../../assets/cl.png"
import pb from "../../assets/pb.png"
import { Link } from "react-router-dom";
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
  }
]

const parentVariants = {
  offscreen: {},
  onscreen: {
    transition: {
      staggerChildren: 0.3,
    },
  },
}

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

export default function ScrollTriggered() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 space-y-24">
      <motion.div
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.2 }}
        variants={parentVariants}
      >
        {items.map((item, i) => (
          <Card key={i} item={item} i={i} />
        ))}
      </motion.div>
      <div className="flex justify-center mt-8">
        <Link
          to="/what-we-do"
          className="inline-flex items-center justify-center bg-yellow-400 text-black px-10 py-4 border rounded-3xl hover:bg-yellow-300 transition-colors"
        >
          View all
        </Link>
      </div>
    </div>
  )
}

function Card({ item, i }) {
  const isEven = i % 2 === 0

  return (
    <>
    <motion.div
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