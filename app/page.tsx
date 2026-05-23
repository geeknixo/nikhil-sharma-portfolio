"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Full Stack Developer | MCA Student"

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Mouse Blob Follower
    const blob = document.getElementById("cursor-blob")
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      if (blob) {
        blob.style.transform = `translate(${x - 200}px, ${y - 200}px)`
      }
    }
    document.addEventListener("mousemove", handleMouseMove)

    // Parallax Effect
    const handleScroll = () => {
      const scroll = window.pageYOffset

      // Hero parallax
      const parallaxTexts = document.querySelectorAll(".parallax-text")
      parallaxTexts.forEach((text) => {
        const speed = text.getAttribute("data-speed")
        if (speed) {
          ;(text as HTMLElement).style.transform = `translateX(${scroll * Number.parseFloat(speed) * 0.1}px)`
        }
      })

      const heroImg = document.getElementById("hero-img")
      if (heroImg) {
        heroImg.style.transform = `translate(-50%, calc(-50% + ${scroll * 0.2}px)) scale(${1 + scroll * 0.0005})`
      }

      // Floating labels in project section
      const labels = document.querySelectorAll(".floating-label")
      labels.forEach((label, index) => {
        const direction = index % 2 === 0 ? 1 : -1
        ;(label as HTMLElement).style.transform = `translateY(${scroll * 0.1 * direction}px)`
      })
    }
    window.addEventListener("scroll", handleScroll)

    // Simple reveal on enter (Intersection Observer)
    const observerOptions = {
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active")
        }
      })
    }, observerOptions)

    document.querySelectorAll(".reveal-text").forEach((text) => {
      observer.observe(text)
    })

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const href = (this as HTMLAnchorElement).getAttribute("href")
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
          })
        }
      })
    })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="blob" id="cursor-blob"></div>

      <nav>
        <div className="logo">NIKHIL SHARMA</div>
        <ul className="nav-links">
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#work">Projects</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section id="hero">
          <div className="hero-title-container container">
            <span className="huge-type parallax-text" data-speed="-2">
              NIKHIL
            </span>
            <span className="huge-type outline-text parallax-text" data-speed="2" style={{ paddingLeft: "100px" }}>
              SHARMA
            </span>
            <div style={{ marginTop: "30px", minHeight: "60px" }}>
              <h1
                style={{
                  fontSize: "2.5rem",
                  fontFamily: "var(--inter)",
                  fontWeight: 300,
                  color: "var(--accent)",
                  letterSpacing: "0.05em",
                }}
              >
                {displayText}
                <span style={{ animation: "blink 1s infinite" }}>|</span>
              </h1>
            </div>
            <div style={{ marginTop: "40px", display: "flex", gap: "30px" }}>
              <a
                href="#work"
                className="cta-button"
                style={{
                  padding: "15px 40px",
                  border: "2px solid var(--accent)",
                  color: "var(--accent)",
                  textDecoration: "none",
                  fontFamily: "var(--syne)",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--accent)"
                  e.currentTarget.style.color = "var(--bg)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent"
                  e.currentTarget.style.color = "var(--accent)"
                }}
              >
                View Work
              </a>
              <a
                href="/resume.pdf"
                className="cta-button secondary"
                style={{
                  padding: "15px 40px",
                  border: "2px solid #555",
                  color: "#888",
                  textDecoration: "none",
                  fontFamily: "var(--syne)",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#fff"
                  e.currentTarget.style.color = "#fff"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#555"
                  e.currentTarget.style.color = "#888"
                }}
              >
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="scrolling-marquee">
          <div className="marquee-inner">
            <span className="huge-type outline-text">MERN STACK — MODERN WEB — FULL STACK — DEVELOPER — </span>
            <span className="huge-type outline-text">MERN STACK — MODERN WEB — FULL STACK — DEVELOPER — </span>
          </div>
        </div>

        {/* SKILLS SECTION */}
        <section id="skills">
          <div className="container">
            <div style={{ maxWidth: "900px" }}>
              <h2
                style={{
                  fontSize: "3rem",
                  fontFamily: "var(--syne)",
                  marginBottom: "40px",
                }}
              >
                TECHNICAL EXPERTISE
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "50px" }}>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Frontend
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
                    {["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Backend
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
                    {["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "JWT Auth"].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Tools &amp; Platforms
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
                    {["Git", "Vercel", "Docker", "Firebase", "AWS", "VS Code"].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Languages
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
                    {["JavaScript", "Python", "HTML/CSS", "SQL", "C++", "Java"].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK SECTION */}
        <section id="work" className="container">
          <div className="sticky-type">PORTFOLIO</div>

          {/* Project 1 */}
          <div className="project-row">
            <div className="project-info">
              <span style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}>001 / E-COMMERCE</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                ROYALRENTALS
              </h3>
              <p>
                A comprehensive e-commerce platform for luxury car rentals. Built with React, Node.js, and MongoDB. Features include real-time booking, payment integration, and an intuitive user dashboard.
              </p>
              <div className="divider"></div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>React</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>Node.js</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>MongoDB</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>Stripe API</span>
              </div>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>YEAR: 2024</p>
            </div>
            <div className="project-media">
              <img
                src="https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&q=80&w=1000"
                alt="RoyalRentals Project"
                className="project-image"
              />
              <div className="floating-label huge-type outline-text" style={{ fontSize: "6rem" }}>
                DRIVE
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-row" style={{ flexDirection: "row-reverse" }}>
            <div className="project-info">
              <span style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}>002 / FURNITURE</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                WOODCRAFTED
              </h3>
              <p>
                A sophisticated furniture e-commerce platform showcasing handcrafted wooden pieces. Full-stack implementation with product catalog, advanced filtering, wishlist, and seamless checkout experience.
              </p>
              <div className="divider"></div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>Next.js</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>TypeScript</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>PostgreSQL</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>Tailwind CSS</span>
              </div>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>YEAR: 2024</p>
            </div>
            <div className="project-media">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000"
                alt="Woodcrafted Project"
                className="project-image"
              />
              <div
                className="floating-label huge-type outline-text"
                style={{ fontSize: "6rem", right: "auto", left: "-100px" }}
              >
                CRAFT
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education">
          <div className="container">
            <h2
              style={{
                fontSize: "3rem",
                fontFamily: "var(--syne)",
                marginBottom: "50px",
              }}
            >
              EDUCATION &amp; CERTIFICATIONS
            </h2>

            <div style={{ display: "grid", gap: "40px" }}>
              {/* MCA */}
              <div
                style={{
                  paddingBottom: "40px",
                  borderBottom: "1px solid #333",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p style={{ color: "var(--accent)", fontFamily: "var(--syne)", fontSize: "0.9rem" }}>2023 — 2025</p>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.8rem", fontFamily: "var(--syne)", marginBottom: "10px" }}>
                    Master of Computer Applications
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>IMS Engineering College, Ghaziabad</p>
                  <p style={{ color: "#666", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    Specialized in Full Stack Development with focus on modern web technologies and software engineering principles.
                  </p>
                </div>
              </div>

              {/* BCA */}
              <div
                style={{
                  paddingBottom: "40px",
                  borderBottom: "1px solid #333",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p style={{ color: "var(--accent)", fontFamily: "var(--syne)", fontSize: "0.9rem" }}>2020 — 2023</p>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.8rem", fontFamily: "var(--syne)", marginBottom: "10px" }}>
                    Bachelor of Computer Applications
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>IMS Engineering College, Ghaziabad</p>
                  <p style={{ color: "#666", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    Foundational knowledge in programming, database management, and software development fundamentals.
                  </p>
                </div>
              </div>

              {/* Certification */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p style={{ color: "var(--accent)", fontFamily: "var(--syne)", fontSize: "0.9rem" }}>2023</p>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.8rem", fontFamily: "var(--syne)", marginBottom: "10px" }}>
                    MERN Stack Certification
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>Professional Development Course</p>
                  <p style={{ color: "#666", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    Intensive hands-on training in MongoDB, Express.js, React, and Node.js with real-world project implementations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact">
          <div className="container">
            <div className="footer-cta">
              <a href="mailto:nikhil.sharma@example.com">LET&apos;S — CONNECT</a>
            </div>
            <div className="divider"></div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--syne)",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                color: "#555",
                flexWrap: "wrap",
                gap: "30px",
              }}
            >
              <div>© 2026 NIKHIL SHARMA</div>
              <div style={{ display: "flex", gap: "30px" }}>
                <a href="https://github.com" style={{ color: "inherit", textDecoration: "none" }}>
                  GITHUB
                </a>
                <a href="https://linkedin.com" style={{ color: "inherit", textDecoration: "none" }}>
                  LINKEDIN
                </a>
                <a href="https://twitter.com" style={{ color: "inherit", textDecoration: "none" }}>
                  TWITTER
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </>
  )
}
