
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
  Globe,
  Palette,
  Braces,
  Database,
  Route,
  GitBranch,
  Smartphone,
  ShieldCheck,
  Workflow,
  LockKeyhole,
  Webhook,
  Server,
  TestTube2,
  Layers,
  Zap,
  CreditCard,
  Cloud,
  Container,
  CloudUpload,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import portrait from "../assets/sylvanus-portrait.png";
import cv from "../assets/Sylvanus-Anang-CV.pdf";

const skills = [
  {
    icon: Code2,
    category: "Frontend",
    name: "HTML5",
    description: "Semantic markup and accessible web structures.",
  },
  {
    icon: Palette,
    category: "Frontend",
    name: "CSS3",
    description: "Responsive layouts, animations and polished interfaces.",
  },
  {
    icon: Braces,
    category: "Programming",
    name: "JavaScript",
    description: "Interactive applications and modern JavaScript features.",
  },
  {
    icon: Layers,
    category: "Frontend",
    name: "React",
    description: "Reusable components, hooks and dynamic user interfaces.",
  },
  {
    icon: Route,
    category: "Frontend",
    name: "Next.js",
    description: "Full-stack React applications and modern routing.",
  },
  {
    icon: Braces,
    category: "Programming",
    name: "TypeScript",
    description: "Type-safe application development and maintainable code.",
  },
  {
    icon: Palette,
    category: "Frontend",
    name: "Tailwind CSS",
    description: "Utility-first styling and responsive design systems.",
  },
  {
    icon: Server,
    category: "Backend",
    name: "Node.js",
    description: "Server-side JavaScript and backend application logic.",
  },
  {
    icon: Server,
    category: "Backend",
    name: "Express.js",
    description: "REST APIs, middleware and backend services.",
  },
  {
    icon: Database,
    category: "Backend",
    name: "Convex",
    description: "Backend functions, database queries and real-time data.",
  },
  {
    icon: Database,
    category: "Backend",
    name: "Supabase",
    description: "Database integration, authentication and backend services.",
  },
  {
    icon: LockKeyhole,
    category: "Authentication",
    name: "Clerk",
    description: "Authentication, user management and protected routes.",
  },
  {
    icon: Route,
    category: "Backend",
    name: "REST APIs",
    description: "API design, integration and request handling.",
  },
  {
    icon: Webhook,
    category: "Backend",
    name: "Webhooks",
    description: "Event-driven integrations and secure webhook handling.",
  },
  {
    icon: ShieldCheck,
    category: "Security",
    name: "Application Security",
    description:
      "Input validation, rate limiting, access control, signature verification and idempotency.",
  },
  {
    icon: Workflow,
    category: "Automation",
    name: "n8n",
    description: "Workflow automation and connecting application services.",
  },
  {
    icon: Sparkles,
    category: "AI Integration",
    name: "Gemini AI",
    description: "Integrating AI capabilities into practical applications.",
  },
  {
    icon: CreditCard,
    category: "Payments",
    name: "Paystack",
    description: "Payment integration and transaction workflows.",
  },
  {
    icon: Database,
    category: "Database",
    name: "PostgreSQL",
    description: "Relational databases, SQL queries and data management.",
  },
  {
    icon: Cloud,
    category: "Cloud",
    name: "AWS",
    description: "Cloud services and infrastructure fundamentals.",
  },
  {
    icon: Container,
    category: "DevOps",
    name: "Docker",
    description: "Containerization and consistent application environments.",
  },
  {
    icon: CloudUpload,
    category: "Deployment",
    name: "Render",
    description: "Deploying and hosting backend services and applications.",
  },
  {
    icon: GitBranch,
    category: "Development",
    name: "Git & GitHub",
    description: "Version control, collaboration and source code management.",
  },
  {
    icon: TestTube2,
    category: "Development",
    name: "Testing & Debugging",
    description: "Testing application logic and troubleshooting issues.",
  },
  {
    icon: Globe,
    category: "Deployment",
    name: "Vercel",
    description: "Deploying and maintaining modern web applications.",
  },
  {
    icon: Smartphone,
    category: "Design",
    name: "Responsive Design",
    description: "Building experiences that work across different devices.",
  },
];

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-container">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="hero-eyebrow">
                <span className="eyebrow-line" />
                HELLO, I'M SYLVANUS ANANG
              </span>

              <h1>
                I build digital experiences that{" "}
                <span className="highlight-text">make an impact.</span>
              </h1>

              <p className="hero-description">
                I'm a Full-Stack Developer focused on building useful,
                reliable web applications — from thoughtful user interfaces
                to backend systems, APIs, databases and integrations.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-button">
                  Explore my work
                  <ArrowDown size={15} />
                </a>

                <a href={cv} download className="secondary-button">
                  Download CV
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="hero-social-proof">
                <span className="availability-dot" />
                Open to opportunities
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="hero-yellow-shape" />
              <div className="hero-black-shape" />
              <div className="hero-dots">••••</div>

              <div className="portrait-frame">
                <img src={portrait} alt="Sylvanus Anang" />
              </div>

              <div className="floating-card developer-card">
                <div className="floating-icon">
                  <Code2 size={19} />
                </div>
                <div>
                  <strong>Full-Stack Developer</strong>
                  <span>Building with purpose</span>
                </div>
              </div>

              <div className="floating-card react-card">
                <Sparkles size={17} />
                <div>
                  <strong>Problem Solver</strong>
                  <span>Always learning</span>
                </div>
              </div>
            </motion.div>
          </div>

          <a href="#about" className="scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-kicker">
                <span className="eyebrow-line" />
                A LITTLE ABOUT ME
              </span>

              <h2>
                Turning ideas into <span>working products.</span>
              </h2>
            </div>

            <div className="about-content">
              <div className="about-decoration">
                <div className="about-yellow-shape" />

                <div className="about-image-placeholder">
                  <img src={portrait} alt="Sylvanus Anang" />
                </div>
              </div>

              <div className="about-text">
                <p className="about-intro">
                  I enjoy solving real problems through technology and
                  turning ideas into practical digital products.
                </p>

                <p>
                  I'm a developer who works across the stack, building
                  responsive interfaces and connecting them to backend
                  systems that make applications useful.
                </p>

                <p>
                  My experience includes React, Next.js, TypeScript,
                  Node.js, Express.js, Convex, Supabase and Clerk. I've
                  also worked with application security, workflow
                  automation, webhooks and AI integrations.
                </p>

                <p>
                  I care about more than making things look good. I want
                  to understand how applications work, how data moves
                  through them and how to make them reliable.
                </p>

                <a href="#skills" className="text-link">
                  Explore my technical skills
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section" id="skills">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-kicker">
                <span className="eyebrow-line" />
                WHAT I WORK WITH
              </span>

              <h2>
                My technical <span>toolkit.</span>
              </h2>

              <p className="skills-intro">
                Technologies and tools I use to build, connect, secure
                and deploy web applications.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <motion.article
                    className="skill-card"
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: (index % 3) * 0.06,
                    }}
                  >
                    <div className="skill-card-top">
                      <div className="skill-icon">
                        <Icon size={21} />
                      </div>

                      <span>{skill.category}</span>
                    </div>

                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <div className="skills-note">
              <div className="skills-note-icon">
                <Zap size={19} />
              </div>

              <p>
                My toolkit keeps evolving as I build projects, explore
                new technologies and take on more challenging problems.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <Projects />

        {/* CONTACT */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;
