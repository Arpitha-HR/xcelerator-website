"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const tools = [
  {
    name: "Discoverability Platform",
    description:
      "Profiling and best fit discovery within any ecosystem for jobs, candidates, content, events, and mentorship networks.",
  },
  {
    name: "Mentoring Platform",
    description: "Process automation around frameworks with AI trial sessions and collaborative mentoring workspaces.",
  },
  {
    name: "Creator Studio",
    description: "Curate and track personalized learning journeys while creating new age learning content.",
  },
  {
    name: "PLXP (Personalized Learning Experience Platform)",
    description: "Learning environment for personalized consumption with collaboration as a core principle.",
  },
  {
    name: "Events Platform",
    description: "Event management optimized for in-event learning and discovery experiences.",
  },
  {
    name: "Activity Platform",
    description: "Interaction driven engagement and learning with AI activity creator capabilities.",
  },
  {
    name: "Evaluation Platform",
    description: "CodeLabs and simulation labs designed for future-ready assessment and evaluation.",
  },
  {
    name: "Knowledge-based Agentic Framework",
    description: "AI-powered framework that provides intelligent assistance and knowledge management.",
  },
]

const whyPoints = [
  "Current educational tools like LMS and UMS are built for outdated learning models",
  "Online education lacks the soul of community learning, making existing tools inadequate",
  "Good teachers who make a difference cannot scale their impact with current systems",
]

const sections = {
  why: {
    title: "Why We Built This",
    content: "Understanding the fundamental problems in current education systems",
    bullets: whyPoints,
  },
  what: {
    title: "What We Offer",
    content: "A comprehensive suite of integrated learning transformation tools",
    tools: tools,
  },
  how: {
    title: "How We Do It",
    content:
      "Through innovative technology, comprehensive support, and proven methodologies that transform learning experiences",
  },
}

export default function PageThree() {
  const [activeSection, setActiveSection] = useState<"why" | "what" | "how">("why")
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 1000
  const page3StartPosition = viewportHeight * 2 // Page 3 starts after 2 viewport heights
  const enterProgress = Math.max(0, Math.min((scrollY - page3StartPosition + viewportHeight) / viewportHeight, 1))
  const scale = 0.8 + enterProgress * 0.2
  const opacity = Math.min(enterProgress * 1.5, 1)

  return (
    <section
      className="min-h-screen bg-black text-white relative overflow-hidden"
      style={{
        transform: `scale(${scale})`,
        opacity: opacity,
        transformOrigin: "center top",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-balance"
          >
            Discover Our Solution
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 text-balance"
          >
            Transforming education through innovative technology and comprehensive learning solutions
          </motion.p>
        </div>

        {/* Navigation Cards */}
        <div className="flex justify-center mb-16">
          <div className="flex gap-4 p-2 bg-gray-900/50 rounded-2xl backdrop-blur-sm border border-gray-800">
            {Object.entries(sections).map(([key, section]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key as "why" | "what" | "how")}
                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  activeSection === key
                    ? "bg-white text-black shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="max-w-6xl mx-auto"
          >
            {/* Section Header */}
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold mb-4">{sections[activeSection].title}</h3>
              <p className="text-xl text-gray-300">{sections[activeSection].content}</p>
            </div>

            {activeSection === "why" && (
              <div className="max-w-4xl mx-auto">
                <h4 className="text-2xl font-semibold mb-8 text-center">Key Challenges We Address</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  {whyPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-gray-900/50 p-6 rounded-xl border border-gray-800"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-300">{point}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "what" && (
              <div>
                <h4 className="text-2xl font-semibold mb-8 text-center">Our Platform Tools</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {tools.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-gray-600 transition-all duration-300 hover:bg-gray-800/50"
                    >
                      <h4 className="text-lg font-semibold mb-3 text-white">{tool.name}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "how" && (
              <div className="max-w-4xl mx-auto text-center">
                <div className="bg-gray-900/50 p-12 rounded-2xl border border-gray-800">
                  <p className="text-xl text-gray-300 leading-relaxed mb-8">
                    We deliver transformation through our comprehensive approach that combines cutting-edge SaaS
                    technology, seamless platform integration, and expert consultancy services. Our methodology focuses
                    on understanding your unique educational challenges and implementing tailored solutions that scale
                    with your organization's growth.
                  </p>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    From initial assessment to full deployment and ongoing support, we ensure every step of your digital
                    transformation journey is guided by proven best practices and innovative educational technology.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
