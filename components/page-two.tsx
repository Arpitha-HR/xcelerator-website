"use client"

import { useRef, useEffect, useState } from "react"

const teamMembers = [
  { name: "Discovery Lead", role: "Platform Architecture", avatar: "/professional-avatar.png" },
  { name: "Mentoring Expert", role: "Process Design", avatar: "/mentor-avatar.jpg" },
  { name: "Content Creator", role: "Learning Journeys", avatar: "/creator-avatar.png" },
  { name: "LXP Specialist", role: "Personalization", avatar: "/learning-specialist.jpg" },
  { name: "Events Manager", role: "Community Building", avatar: "/events-manager.jpg" },
  { name: "Activity Designer", role: "Engagement", avatar: "/activity-designer.jpg" },
  { name: "Evaluation Lead", role: "Assessment", avatar: "/evaluation-expert.jpg" },
  { name: "AI Engineer", role: "Agentic Framework", avatar: "/ai-engineer.jpg" },
  { name: "Product Manager", role: "Suite Integration", avatar: "/product-manager-brainstorm.png" },
  { name: "UX Designer", role: "Learning Experience", avatar: "/ux-designer-workflow.png" },
]

export default function PageTwo() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 1000

  // Zoom-in effect when entering view (first viewport)
  const enterProgress = Math.min(scrollY / viewportHeight, 1)
  const enterScale = 0.8 + enterProgress * 0.2
  const enterOpacity = Math.min(enterProgress * 1.5, 1)

  // Zoom-out effect when leaving view (second viewport)
  const exitProgress = Math.max(0, Math.min((scrollY - viewportHeight) / viewportHeight, 1))
  const exitScale = 1 - exitProgress * 0.2
  const exitOpacity = 1 - exitProgress * 0.5

  // Combine effects based on scroll position
  const finalScale = scrollY < viewportHeight ? enterScale : exitScale
  const finalOpacity = scrollY < viewportHeight ? enterOpacity : exitOpacity

  return (
    <section
      className="min-h-screen bg-background text-foreground"
      style={{
        transform: `scale(${finalScale})`,
        opacity: finalOpacity,
        transformOrigin: "center center",
      }}
    >
      {/* About Us Section */}
      <div className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-balance mb-12 text-center">About Us</h2>

        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground text-center">
          <p className="text-balance">
            The current education system as a process of standard operands is not working. We see talented individuals
            struggling to find opportunities, government schools lacking learning outcomes, and even exceptional
            teachers unable to scale their impact.
          </p>

          <p className="text-balance">
            We want to be the tools that enable the future of education - both individual learning and systemic,
            collective learning environments. Current educational tools like LMS and UMS are built for outdated modes of
            education, while online education lacks the soul of community learning.
          </p>

          <p className="text-balance">
            We're in pursuit of equipping the world with technology products that enable new-age learning environments
            to flourish and achieve transformational outcomes. Through our integrated SaaS suite, we provide independent
            transformation tools, curated implementation support, and consultancy services based on best practices.
          </p>
        </div>
      </div>

      {/* Our Team Section */}
      <div className="pb-20">
        <h3 className="text-3xl md:text-4xl font-light tracking-tight text-balance mb-12 text-center">Our Team</h3>

        <div className="relative overflow-hidden">
          {/* Auto-scrolling container */}
          <div
            ref={scrollRef}
            className="flex gap-6 animate-scroll-horizontal hover:pause-animation"
            style={{
              width: "calc(280px * 20)",
              animation: "scroll-horizontal 30s linear infinite",
            }}
          >
            {/* First set of team members */}
            {teamMembers.map((member, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 w-64 bg-card border border-border rounded-lg p-6 text-center hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden bg-muted">
                  <img
                    src={member.avatar || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-medium text-foreground mb-1">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}

            {/* Duplicate set for seamless loop */}
            {teamMembers.map((member, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 w-64 bg-card border border-border rounded-lg p-6 text-center hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden bg-muted">
                  <img
                    src={member.avatar || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-medium text-foreground mb-1">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>

          {/* Manual scroll overlay for interaction */}
          <div
            className="absolute inset-0 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            onMouseDown={(e) => {
              const startX = e.pageX - scrollRef.current!.offsetLeft
              const scrollLeft = scrollRef.current!.scrollLeft

              const handleMouseMove = (e: MouseEvent) => {
                const x = e.pageX - scrollRef.current!.offsetLeft
                const walk = (x - startX) * 2
                scrollRef.current!.scrollLeft = scrollLeft - walk
              }

              const handleMouseUp = () => {
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }

              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          >
            <div className="flex gap-6 pointer-events-none">
              {teamMembers.map((_, index) => (
                <div key={index} className="flex-shrink-0 w-64 h-40 opacity-0" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-horizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-280px * 10));
          }
        }
        
        .animate-scroll-horizontal {
          animation: scroll-horizontal 30s linear infinite;
        }
        
        .pause-animation:hover {
          animation-play-state: paused;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
