"use client";

import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const skillsRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const textY = useTransform(smoothProgress, [0, 1], ["0%", "-50%"]);
  const heroInView = useInView(heroRef, { threshold: 0.3 });
  const skillsInView = useInView(skillsRef, { threshold: 0.1 });

  const rotatingWords = ["VISIONARY", "ARCHITECT", "INNOVATOR", "CREATOR"];

  useEffect(() => {
    setIsLoaded(true);
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);

    // Rotating words animation
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      clearInterval(wordInterval);
    };
  }, []);

  const textEnter = () => setCursorVariant("text");
  const textLeave = () => setCursorVariant("default");

  // Advanced animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0, rotateX: -15 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.8
      }
    }
  };

  const letterVariants = {
    hidden: { y: 50, opacity: 0, rotateY: -90 },
    visible: {
      y: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Enhanced Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full mix-blend-difference pointer-events-none z-50"
        style={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        animate={{
          scale: cursorVariant === "text" ? 3 : 1,
          opacity: cursorVariant === "text" ? 0.8 : 0.6,
          background: cursorVariant === "text" 
            ? "linear-gradient(45deg, #06b6d4, #8b5cf6, #ec4899)"
            : "linear-gradient(45deg, #06b6d4, #8b5cf6)"
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        <motion.div
          className="w-full h-full rounded-full"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      </motion.div>

      {/* Ultra-Advanced Background System */}
      <div className="fixed inset-0 z-0">
        {/* Animated base gradient */}
        <motion.div 
          className="absolute inset-0"
          style={{ y: backgroundY }}
          animate={{
            background: [
              "linear-gradient(45deg, #0f0f23, #1a1a2e, #16213e)",
              "linear-gradient(45deg, #16213e, #0f3460, #1a1a2e)",
              "linear-gradient(45deg, #1a1a2e, #16213e, #0f0f23)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating geometric shapes */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                scale: [0.5, 1.5, 0.5],
                opacity: [0.3, 1, 0.3],
                rotate: [0, 360]
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Pulsing energy waves */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Interactive mouse magnetic field */}
        <motion.div
          className="absolute w-96 h-96 rounded-full pointer-events-none"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
          animate={{
            background: [
              "radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(6, 182, 212, 0.1) 40%, transparent 70%)",
              "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, rgba(236, 72, 153, 0.1) 40%, transparent 70%)",
              "radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)"
            ],
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ 
            background: { duration: 3, repeat: Infinity },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8, repeat: Infinity, ease: "linear" }
          }}
        />

        {/* Matrix rain effect */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent"
              style={{
                left: `${i * 5}%`,
                height: "100px",
              }}
              animate={{
                y: [-100, window.innerHeight + 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero Section with Advanced Animations */}
      <motion.section 
        ref={heroRef}
        className="relative z-10 min-h-screen flex items-center justify-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
      >
        <div className="max-w-7xl mx-auto text-center">
          
          {/* Ultra-Advanced Profile Container */}
          <motion.div
            className="relative mb-16"
            variants={itemVariants}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <div className="relative w-80 h-80 mx-auto">
              {/* Multiple rotating orbital rings */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute border-2 rounded-full opacity-60`}
                  style={{
                    inset: `${i * 12}px`,
                    borderImage: `linear-gradient(${45 + i * 90}deg, transparent, #06b6d4, transparent, #8b5cf6, transparent, #ec4899, transparent) 1`,
                  }}
                  animate={{ 
                    rotate: i % 2 === 0 ? [0, 360] : [360, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    rotate: { duration: 8 + i * 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                />
              ))}
              
              {/* Pulsing energy core */}
              <motion.div
                className="absolute inset-16 rounded-full"
                animate={{
                  background: [
                    "radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(6, 182, 212, 0.2) 50%, transparent 100%)",
                    "radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(236, 72, 153, 0.2) 50%, transparent 100%)",
                    "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 100%)"
                  ],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Main profile image with hologram effects */}
              <motion.div
                className="absolute inset-16 rounded-full overflow-hidden border-4 border-white/20 backdrop-blur-sm"
                whileHover={{ scale: 1.1, rotateY: 15, z: 50 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img
                  src="/mypic.png"
                  alt="Ahmed"
                  className="w-full h-full object-cover"
                  animate={{
                    filter: [
                      "hue-rotate(0deg) saturate(1)",
                      "hue-rotate(90deg) saturate(1.2)",
                      "hue-rotate(180deg) saturate(1)",
                      "hue-rotate(270deg) saturate(1.2)",
                      "hue-rotate(360deg) saturate(1)"
                    ]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Multiple scanning lines */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                    animate={{ y: [-4, 200, -4] }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      delay: i * 1,
                      ease: "linear" 
                    }}
                  />
                ))}
              </motion.div>

              {/* Orbiting energy particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    background: `linear-gradient(45deg, #06b6d4, #8b5cf6, #ec4899)`,
                    left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 12)}%`,
                    top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 12)}%`,
                  }}
                  animate={{
                    rotate: [0, 360],
                    scale: [0.5, 1.5, 0.5],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, delay: i * 0.2 },
                    opacity: { duration: 2, repeat: Infinity, delay: i * 0.2 }
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Animated Hero Text */}
          <motion.div
            style={{ y: textY }}
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
            variants={itemVariants}
          >
            {/* Main name with letter-by-letter animation */}
            <motion.h1 className="text-8xl md:text-9xl lg:text-[12rem] font-black leading-none mb-8">
              {"AHMED".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent"
                  variants={letterVariants}
                  whileHover={{ 
                    scale: 1.2, 
                    rotateY: 15,
                    textShadow: "0 0 20px rgba(139, 92, 246, 0.8)"
                  }}
                  animate={{
                    textShadow: [
                      "0 0 10px rgba(139, 92, 246, 0.5)",
                      "0 0 30px rgba(6, 182, 212, 0.7)",
                      "0 0 10px rgba(236, 72, 153, 0.5)",
                      "0 0 30px rgba(139, 92, 246, 0.7)"
                    ],
                  }}
                  transition={{ 
                    textShadow: { duration: 4, repeat: Infinity },
                    ...letterVariants.visible.transition,
                    delay: index * 0.1
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            {/* Dynamic rotating subtitle */}
            <motion.div
              className="relative mb-12"
              variants={itemVariants}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-slate-300">NEXT.JS </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWord}
                    className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                    initial={{ y: 50, opacity: 0, rotateX: -90 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: -50, opacity: 0, rotateX: 90 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  >
                    {rotatingWords[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </h2>
              
              {/* Animated skill indicators */}
              <motion.div className="flex items-center justify-center gap-8 text-2xl text-slate-300">
                {["⚡ SPEED", "🎨 DESIGN", "🚀 SCALE"].map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="font-light tracking-widest"
                    animate={{
                      opacity: [0.4, 1, 0.4],
                      y: [0, -8, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 1,
                      ease: "easeInOut"
                    }}
                    whileHover={{ scale: 1.2, color: "#06b6d4" }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* Enhanced description with word animations */}
            <motion.p
              className="text-2xl md:text-3xl text-slate-300 max-w-5xl mx-auto mb-16 leading-relaxed font-light"
              variants={itemVariants}
            >
              {"I architect digital masterpieces that transcend expectations. Every pixel, every interaction, every millisecond is crafted to create unforgettable experiences that drive real business results."
                .split(" ")
                .map((word, index) => (
                  <motion.span
                    key={index}
                    className="inline-block mr-2"
                    whileHover={{ 
                      scale: 1.1, 
                      color: "#06b6d4",
                      textShadow: "0 0 10px rgba(6, 182, 212, 0.5)"
                    }}
                    animate={{
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      opacity: { duration: 4, repeat: Infinity, delay: index * 0.1 }
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Ultra-Animated Skills Section */}
      <motion.section 
        ref={skillsRef}
        className="relative z-10 py-32 px-4"
        variants={containerVariants}
        initial="hidden"
        animate={skillsInView ? "visible" : "hidden"}
      >
        <div className="max-w-8xl mx-auto">
          <motion.h3 
            className="text-6xl md:text-7xl font-black text-center mb-20"
            variants={itemVariants}
          >
            {"SUPERPOWERS".split("").map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                whileHover={{ 
                  scale: 1.3, 
                  rotateY: 360,
                  color: "#ffffff"
                }}
                animate={{
                  rotateY: [0, 5, 0],
                  textShadow: [
                    "0 0 20px rgba(6, 182, 212, 0.3)",
                    "0 0 40px rgba(139, 92, 246, 0.5)",
                    "0 0 20px rgba(236, 72, 153, 0.3)"
                  ]
                }}
                transition={{
                  rotateY: { duration: 3, repeat: Infinity, delay: index * 0.1 },
                  textShadow: { duration: 4, repeat: Infinity, delay: index * 0.2 }
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { 
                icon: "⚡", 
                title: "QUANTUM SPEED", 
                desc: "Sub-200ms load times with advanced SSR optimization, intelligent prefetching, and cutting-edge caching strategies that make competitors look static.",
                gradient: "from-yellow-300 via-orange-400 to-red-500",
                glowColor: "rgba(251, 191, 36, 0.4)"
              },
              { 
                icon: "🎨", 
                title: "DESIGN MASTERY", 
                desc: "Pixel-perfect interfaces that respond fluidly across infinite screen sizes, crafted with advanced CSS architecture and motion design principles.",
                gradient: "from-green-300 via-emerald-400 to-teal-500",
                glowColor: "rgba(34, 197, 94, 0.4)"
              },
              { 
                icon: "🔮", 
                title: "SEO DOMINANCE", 
                desc: "First-page rankings guaranteed through semantic HTML mastery, structured data wizardry, and Core Web Vitals optimization that Google rewards.",
                gradient: "from-blue-300 via-indigo-400 to-purple-500",
                glowColor: "rgba(59, 130, 246, 0.4)"
              },
              { 
                icon: "💎", 
                title: "CONVERSION ALCHEMY", 
                desc: "Transform visitors into customers with psychological UX patterns, strategic funnel design, and A/B tested elements that maximize revenue.",
                gradient: "from-purple-300 via-pink-400 to-rose-500",
                glowColor: "rgba(168, 85, 247, 0.4)"
              },
              { 
                icon: "🛡️", 
                title: "FORTRESS SECURITY", 
                desc: "Enterprise-grade protection with advanced JWT implementation, OWASP compliance, and multi-layered defense against modern threats.",
                gradient: "from-red-300 via-rose-400 to-pink-500",
                glowColor: "rgba(239, 68, 68, 0.4)"
              },
              { 
                icon: "🚀", 
                title: "INFINITE SCALE", 
                desc: "Architecture that grows from startup to unicorn with microservices-ready design, cloud-native deployment, and auto-scaling infrastructure.",
                gradient: "from-indigo-300 via-purple-400 to-violet-500",
                glowColor: "rgba(99, 102, 241, 0.4)"
              },
            ].map((skill, index) => (
              <motion.div
                key={skill.title}
                className="group relative h-full"
                variants={itemVariants}
                whileHover={{ 
                  y: -25, 
                  rotateX: 15, 
                  rotateY: 10,
                  scale: 1.05,
                  z: 100,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                onMouseEnter={() => setCursorVariant("text")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                {/* Advanced card container */}
                <motion.div 
                  className="relative h-full bg-slate-950/70 backdrop-blur-2xl border border-slate-800/50 rounded-3xl p-10 overflow-hidden"
                  animate={{
                    borderColor: [
                      "rgba(148, 163, 184, 0.3)",
                      "rgba(139, 92, 246, 0.5)",
                      "rgba(6, 182, 212, 0.5)",
                      "rgba(148, 163, 184, 0.3)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  
                  {/* Multi-layer glow system */}
                  <motion.div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-xl"
                    style={{ 
                      background: `radial-gradient(circle at center, ${skill.glowColor} 0%, transparent 70%)`,
                      transform: 'scale(1.5)'
                    }}
                    animate={{
                      scale: [1.5, 1.8, 1.5],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      scale: { duration: 3, repeat: Infinity },
                      rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                    }}
                  />
                  
                  {/* Animated border gradient */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${skill.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-3xl`}
                    animate={{
                      background: [
                        `linear-gradient(0deg, ${skill.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(90deg, ${skill.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(180deg, ${skill.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(270deg, ${skill.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(360deg, ${skill.gradient.split(' ').slice(1).join(' ')})`
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Content with enhanced animations */}
                  <div className="relative z-10">
                    <motion.div 
                      className="text-8xl mb-8 relative inline-block"
                      whileHover={{ 
                        scale: 1.4, 
                        rotate: [0, -15, 15, 0],
                        transition: { duration: 0.6 }
                      }}
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{
                        rotate: { duration: 4, repeat: Infinity },
                        scale: { duration: 2, repeat: Infinity }
                      }}
                    >
                      {skill.icon}
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-r ${skill.gradient} opacity-0 group-hover:opacity-60 blur-2xl rounded-full transition-opacity duration-500`}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0, 0.3, 0]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>

                    <motion.h4 
                      className="text-3xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 group-hover:from-white group-hover:to-purple-300 transition-all duration-500"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      style={{ backgroundSize: "200% 200%" }}
                    >
                      {skill.title}
                    </motion.h4>
                    
                    <motion.p 
                      className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-300 transition-colors duration-500"
                      animate={{
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {skill.desc}
                    </motion.p>
                  </div>

                  {/* Enhanced particle effects */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`absolute w-2 h-2 bg-gradient-to-r ${skill.gradient} rounded-full opacity-0 group-hover:opacity-100`}
                        style={{
                          left: `${15 + i * 10}%`,
                          top: `${20 + (i % 4) * 20}%`,
                        }}
                        animate={{
                          y: [0, -40, 0],
                          x: [0, Math.random() * 20 - 10, 0],
                          opacity: [0, 1, 0],
                          scale: [0.5, 1.5, 0.5],
                          rotate: [0, 360]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>

                  {/* Energy wave effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
                    animate={{
                      background: [
                        "linear-gradient(45deg, transparent, rgba(139, 92, 246, 0.1), transparent)",
                        "linear-gradient(135deg, transparent, rgba(6, 182, 212, 0.1), transparent)",
                        "linear-gradient(225deg, transparent, rgba(236, 72, 153, 0.1), transparent)",
                        "linear-gradient(315deg, transparent, rgba(139, 92, 246, 0.1), transparent)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Ultra-Animated CTA Section */}
      <motion.section 
        className="relative z-10 py-32 px-4"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.h3 
              className="text-6xl md:text-7xl font-black mb-8"
              animate={{
                textShadow: [
                  "0 0 20px rgba(6, 182, 212, 0.5)",
                  "0 0 40px rgba(139, 92, 246, 0.7)",
                  "0 0 20px rgba(236, 72, 153, 0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {"READY TO DOMINATE?".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  animate={{
                    y: [0, -10, 0],
                    rotateY: [0, 10, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.1,
                    ease: "easeInOut"
                  }}
                  whileHover={{ scale: 1.2, rotateY: 360 }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h3>
            
            <motion.p 
              className="text-2xl md:text-3xl text-slate-300 mb-16 leading-relaxed font-light max-w-4xl mx-auto"
              animate={{
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Stop settling for ordinary. Let's build something that makes your competition irrelevant.
            </motion.p>

            <motion.div
              className="relative inline-block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant("text")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              {/* Multi-layer animated glow system */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl blur-2xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ 
                  scale: { duration: 3, repeat: Infinity },
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                  opacity: { duration: 2, repeat: Infinity }
                }}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-2xl blur-xl opacity-75"
                animate={{
                  scale: [1.1, 0.9, 1.1],
                  rotate: [360, 0, 360]
                }}
                transition={{ 
                  scale: { duration: 4, repeat: Infinity },
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" }
                }}
              />
              
              <motion.a
                href="/contact"
                className="relative inline-flex items-center px-16 py-8 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white text-2xl font-black rounded-2xl border-2 border-white/20 backdrop-blur-sm overflow-hidden group"
                animate={{
                  background: [
                    "linear-gradient(45deg, #06b6d4, #8b5cf6, #ec4899)",
                    "linear-gradient(135deg, #ec4899, #06b6d4, #8b5cf6)",
                    "linear-gradient(225deg, #8b5cf6, #ec4899, #06b6d4)",
                    "linear-gradient(315deg, #06b6d4, #8b5cf6, #ec4899)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {/* Animated background layers */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Content */}
                <motion.span 
                  className="relative z-10 mr-6 tracking-wider"
                  animate={{
                    textShadow: [
                      "0 0 10px rgba(255, 255, 255, 0.5)",
                      "0 0 20px rgba(6, 182, 212, 0.8)",
                      "0 0 10px rgba(255, 255, 255, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Contact Me
                </motion.span>
                <motion.div
                  className="relative z-10"
                  animate={{ 
                    x: [0, 10, 0],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    x: { duration: 2, repeat: Infinity },
                    rotate: { duration: 4, repeat: Infinity, ease: "linear" }
                  }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </motion.div>
                
                {/* Multiple shine effects */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-l from-transparent via-white/20 to-transparent skew-x-12"
                  animate={{ x: ["200%", "-200%"] }}
                  transition={{ duration: 4, repeat: Infinity, repeatDelay: 1 }}
                />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Animated Footer */}
      <motion.footer 
        className="relative z-10 py-16 px-4 border-t border-slate-800/30"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            className="text-slate-500 text-lg"
            animate={{
              opacity: [0.5, 1, 0.5],
              textShadow: [
                "0 0 5px rgba(139, 92, 246, 0.3)",
                "0 0 15px rgba(6, 182, 212, 0.5)",
                "0 0 5px rgba(139, 92, 246, 0.3)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            © 2025 Malik Ahmed
          </motion.p>
        </div>
      </motion.footer>

      {/* Floating action elements */}
      <div className="fixed bottom-8 right-8 z-20">
        <motion.div
          className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center cursor-pointer"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
            boxShadow: [
              "0 0 20px rgba(139, 92, 246, 0.3)",
              "0 0 40px rgba(6, 182, 212, 0.5)",
              "0 0 20px rgba(139, 92, 246, 0.3)"
            ]
          }}
          transition={{
            scale: { duration: 2, repeat: Infinity },
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            boxShadow: { duration: 3, repeat: Infinity }
          }}
          whileHover={{ scale: 1.2, rotate: 180 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↑
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}