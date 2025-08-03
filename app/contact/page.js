"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export default function ContactPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    setIsVisible(true);
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  const contactInfo = [
    {
      icon: "👤",
      label: "Name",
      value: "Ahmed",
      subtitle: "Next.js Developer & Digital Visionary",
      gradient: "from-cyan-400 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.4)",
      action: null
    },
    {
      icon: "📧",
      label: "Email",
      value: "mahmed336212@gmail.com",
      subtitle: "Let's discuss your next project",
      gradient: "from-purple-400 to-pink-500",
      glowColor: "rgba(139, 92, 246, 0.4)",
      action: () => window.open("mailto:mahmed336212@gmail.com")
    },
    {
      icon: "📱",
      label: "Phone",
      value: "+92 312 9288557",
      subtitle: "Available for consultations",
      gradient: "from-green-400 to-emerald-500",
      glowColor: "rgba(34, 197, 94, 0.4)",
      action: () => window.open("tel:+923129288557")
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { y: 100, opacity: 0, rotateX: -30 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Enhanced Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full mix-blend-difference pointer-events-none z-50"
        style={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        animate={{
          scale: cursorVariant === "hover" ? 3 : 1,
          opacity: cursorVariant === "hover" ? 0.8 : 0.6,
          background: cursorVariant === "hover" 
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
              "linear-gradient(135deg, #0f0f23, #1a1a2e, #16213e)",
              "linear-gradient(135deg, #16213e, #0f3460, #1a1a2e)",
              "linear-gradient(135deg, #1a1a2e, #16213e, #0f0f23)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating contact-themed particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                background: `linear-gradient(45deg, #06b6d4, #8b5cf6, #ec4899)`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                scale: [0.5, 1.5, 0.5],
                opacity: [0.3, 1, 0.3],
                rotate: [0, 360]
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Dynamic connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {[...Array(10)].map((_, i) => (
            <motion.line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#gradient)"
              strokeWidth="1"
              animate={{
                opacity: [0, 1, 0],
                pathLength: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          ))}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        {/* Interactive mouse aura */}
        <motion.div
          className="absolute w-96 h-96 rounded-full pointer-events-none"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
          animate={{
            background: [
              "radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)",
              "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.1) 40%, transparent 70%)",
              "radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(6, 182, 212, 0.1) 40%, transparent 70%)"
            ],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ 
            background: { duration: 4, repeat: Infinity },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8, repeat: Infinity, ease: "linear" }
          }}
        />
      </div>

      {/* Header Section */}
      <motion.div 
        className="relative z-10 pt-20 pb-16 px-6"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        {/* Back to Home Button */}
        <motion.div
          className="absolute top-8 left-8"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-slate-900/50 backdrop-blur-xl border border-slate-700 rounded-2xl text-slate-300 hover:text-white transition-all duration-300 group"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
            animate={{
              boxShadow: [
                "0 0 20px rgba(6, 182, 212, 0.0)",
                "0 0 20px rgba(6, 182, 212, 0.3)",
                "0 0 20px rgba(6, 182, 212, 0.0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              className="mr-3"
              animate={{ x: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ←
            </motion.div>
            <span className="font-semibold">Back to Home</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
        </motion.div>

        {/* Page Title */}
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            className="text-6xl md:text-8xl font-black mb-8"
            variants={itemVariants}
          >
            {"LET'S CONNECT".split("").map((char, index) => (
              <motion.span
                key={index}
                className="inline-block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                animate={{
                  y: [0, -10, 0],
                  rotateY: [0, 10, 0],
                  textShadow: [
                    "0 0 20px rgba(6, 182, 212, 0.3)",
                    "0 0 40px rgba(139, 92, 246, 0.5)",
                    "0 0 20px rgba(236, 72, 153, 0.3)"
                  ]
                }}
                transition={{
                  y: { duration: 2, repeat: Infinity, delay: index * 0.1 },
                  rotateY: { duration: 3, repeat: Infinity, delay: index * 0.1 },
                  textShadow: { duration: 4, repeat: Infinity, delay: index * 0.1 }
                }}
                whileHover={{ scale: 1.2, rotateY: 360 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-slate-300 mb-16 font-light max-w-4xl mx-auto"
            variants={itemVariants}
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Ready to transform your ideas into digital masterpieces? Let's start the conversation.
          </motion.p>
        </div>
      </motion.div>

      {/* Contact Information Cards */}
      <motion.section 
        className="relative z-10 py-16 px-6"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((contact, index) => (
              <motion.div
                key={contact.label}
                className="group relative"
                variants={itemVariants}
                whileHover={{ 
                  y: -20, 
                  rotateX: 10, 
                  rotateY: 5,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
                onMouseEnter={() => {
                  setCursorVariant("hover");
                  setActiveCard(index);
                }}
                onMouseLeave={() => {
                  setCursorVariant("default");
                  setActiveCard(null);
                }}
                onClick={contact.action}
                style={{ cursor: contact.action ? 'pointer' : 'default' }}
              >
                {/* Card Container */}
                <motion.div 
                  className="relative h-full bg-slate-950/70 backdrop-blur-2xl border border-slate-800/50 rounded-3xl p-10 overflow-hidden"
                  animate={{
                    borderColor: activeCard === index 
                      ? ["rgba(6, 182, 212, 0.5)", "rgba(139, 92, 246, 0.5)", "rgba(236, 72, 153, 0.5)"]
                      : "rgba(148, 163, 184, 0.3)"
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  
                  {/* Dynamic Glow Effect */}
                  <motion.div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-xl"
                    style={{ 
                      background: `radial-gradient(circle at center, ${contact.glowColor} 0%, transparent 70%)`,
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
                  
                  {/* Gradient Border Animation */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${contact.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl`}
                    animate={{
                      background: [
                        `linear-gradient(0deg, ${contact.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(90deg, ${contact.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(180deg, ${contact.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(270deg, ${contact.gradient.split(' ').slice(1).join(' ')})`,
                        `linear-gradient(360deg, ${contact.gradient.split(' ').slice(1).join(' ')})`
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10 text-center">
                    {/* Animated Icon */}
                    <motion.div 
                      className="text-7xl mb-6 relative inline-block"
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{
                        rotate: { duration: 4, repeat: Infinity },
                        scale: { duration: 2, repeat: Infinity }
                      }}
                      whileHover={{ 
                        scale: 1.3, 
                        rotate: [0, -20, 20, 0],
                        transition: { duration: 0.6 }
                      }}
                    >
                      {contact.icon}
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-r ${contact.gradient} opacity-0 group-hover:opacity-50 blur-2xl rounded-full transition-opacity duration-500`}
                        animate={{
                          scale: [1, 1.3, 1],
                          rotate: [0, 360]
                        }}
                        transition={{ 
                          scale: { duration: 3, repeat: Infinity },
                          rotate: { duration: 6, repeat: Infinity, ease: "linear" }
                        }}
                      />
                    </motion.div>

                    {/* Label */}
                    <motion.h3 
                      className="text-2xl font-bold mb-4 text-slate-300 group-hover:text-white transition-colors duration-300"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      {contact.label}
                    </motion.h3>
                    
                    {/* Value */}
                    <motion.p 
                      className={`text-xl font-semibold mb-3 bg-gradient-to-r ${contact.gradient} bg-clip-text text-transparent`}
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      style={{ backgroundSize: "200% 200%" }}
                    >
                      {contact.value}
                    </motion.p>
                    
                    {/* Subtitle */}
                    <motion.p 
                      className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300"
                      animate={{
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {contact.subtitle}
                    </motion.p>

                    {/* Click indicator for interactive cards */}
                    {contact.action && (
                      <motion.div
                        className="mt-4 text-xs text-slate-500 group-hover:text-slate-400 transition-colors duration-300"
                        animate={{
                          opacity: [0.5, 1, 0.5],
                          y: [0, -2, 0]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Click to {contact.label === 'Email' ? 'send email' : 'call'}
                      </motion.div>
                    )}
                  </div>

                  {/* Floating particles on hover */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`absolute w-2 h-2 bg-gradient-to-r ${contact.gradient} rounded-full opacity-0 group-hover:opacity-100`}
                        style={{
                          left: `${20 + i * 12}%`,
                          top: `${30 + (i % 3) * 20}%`,
                        }}
                        animate={{
                          y: [0, -30, 0],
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

                  {/* Energy pulse effect */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
                    animate={{
                      background: [
                        `radial-gradient(circle at center, ${contact.glowColor} 0%, transparent 70%)`,
                        `radial-gradient(circle at center, transparent 0%, ${contact.glowColor} 50%, transparent 100%)`,
                        `radial-gradient(circle at center, ${contact.glowColor} 0%, transparent 70%)`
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

      {/* Call to Action Section */}
      <motion.section 
        className="relative z-10 py-20 px-6"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3 
            className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{
              textShadow: [
                "0 0 20px rgba(6, 182, 212, 0.5)",
                "0 0 40px rgba(139, 92, 246, 0.7)",
                "0 0 20px rgba(236, 72, 153, 0.5)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Let's Build Something Extraordinary
          </motion.h3>
          
          <motion.p 
            className="text-xl text-slate-300 mb-12 leading-relaxed"
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Whether you're a startup with a bold vision or an enterprise ready to innovate, 
            I'm here to turn your ideas into digital reality.
          </motion.p>
        </div>
      </motion.section>

      {/* Floating Elements */}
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