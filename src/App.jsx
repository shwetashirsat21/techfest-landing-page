
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Bot, Trophy,
  Code2, Cpu, Globe, Menu, X, Zap
} from "lucide-react";
import "./App.css";

const events = [
  {
    title: "Competitions",
    icon: Trophy,
    desc: "Challenge your limits. Compete with brilliant minds.",
    link: "https://techfest.org/competitions",
    color: "#00e5ff"
  },
  {
    title: "Workshops",
    icon: Code2,
    desc: "Learn emerging technologies through hands-on experiences.",
    link: "https://techfest.org/workshops",
    color: "#a78bfa"
  },
  {
    title: "Robowars",
    icon: Bot,
    desc: "Experience the ultimate clash of engineering and innovation.",
    link: "https://techfest.org/",
    color: "#ff7849"
  },
  {
    title: "Exhibitions",
    icon: Cpu,
    desc: "Discover extraordinary innovations and future technologies.",
    link: "https://techfest.org/",
    color: "#34d399"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="website">

      <nav className="navbar">
        <a className="logo" href="#home">
          <Zap size={25} />
          TECHFEST<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="https://techfest.org/">Official Website</a>
        </div>

        <a className="nav-button" href="#events">
          Explore <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">

        <div className="grid-bg"></div>
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <div className="orbital-system">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>
        </div>

        <div className="particles">
          {Array.from({ length: 30 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 23) % 100}%`,
                animationDelay: `${i * 0.17}s`
              }}
            />
          ))}
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-tag">
            <span className="status-dot"></span>
            IIT BOMBAY PRESENTS
          </div>

          <p className="hero-small">THE FUTURE STARTS HERE</p>

          <h1>TECHFEST<span>.</span></h1>

          <h2>BEYOND THE FUTURE</h2>

          <p className="hero-description">
            Where imagination meets engineering.
            Discover a universe of innovation, technology
            and infinite possibilities.
          </p>

          <div className="hero-buttons">
            <a className="primary-btn" href="#events">
              Explore Events <ArrowRight size={20} />
            </a>

            <a className="secondary-btn" href="#about">
              Discover Techfest
            </a>
          </div>

          <div className="location">
            <Globe size={17} />
            IIT Bombay · Mumbai · India
          </div>
        </motion.div>

        <a href="#events" className="scroll-indicator">
          SCROLL TO EXPLORE
          <span></span>
        </a>
      </section>

      <div className="ticker">
        <div className="ticker-content">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i}>
              INNOVATE ✦ ENGINEER ✦ CREATE ✦ EXPLORE ✦
            </span>
          ))}
        </div>
      </div>

      <section className="events-section" id="events">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">01 / EXPERIENCES</p>
          <h2>Explore the <span>Extraordinary.</span></h2>
          <p>Discover a world beyond conventional technology.</p>
        </motion.div>

        <div className="event-grid">
          {events.map((event, i) => {
            const Icon = event.icon;

            return (
              <motion.a
                key={event.title}
                href={event.link}
                className="event-card"
                style={{ "--accent": event.color }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <div className="card-top">
                  <div className="event-icon">
                    <Icon size={32} />
                  </div>
                  <span>0{i + 1}</span>
                </div>

                <h3>{event.title}</h3>
                <p>{event.desc}</p>

                <div className="card-link">
                  Explore <ArrowUpRight size={19} />
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">02 / OUR VISION</p>

          <h2>
            More than a festival.
            <br />
            <span>A celebration of innovation.</span>
          </h2>

          <p className="about-description">
            Techfest, IIT Bombay brings together technology
            enthusiasts, innovators, researchers and students
            to explore science, engineering and the future
            of technology.
          </p>

          <a className="primary-btn" href="https://techfest.org/">
            Visit Official Website <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <div className="about-graphic">
          <div className="graphic-ring ring-a"></div>
          <div className="graphic-ring ring-b"></div>
          <div className="graphic-ring ring-c"></div>
          <Cpu size={85} />
        </div>
      </section>

      <section className="cta-section">
        <p className="section-label">03 / THE NEXT FRONTIER</p>
        <h2>Ready to shape<br /><span>the future?</span></h2>
        <p>Your journey into innovation begins here.</p>
        <a className="primary-btn" href="https://techfest.org/">
          Discover Techfest <ArrowRight size={20} />
        </a>
      </section>

      <footer>
        <div className="logo">
          <Zap size={24} />
          TECHFEST<span>.</span>
        </div>

        <p>IIT Bombay · Science & Technology Festival</p>

        <p className="disclaimer">
          Unofficial landing page concept created for
          the Campus Ambassador Web Development Task.
        </p>

        <a href="https://techfest.org/">
          Official Website <ArrowUpRight size={15} />
        </a>
      </footer>

    </div>
  );
}

export default App;
