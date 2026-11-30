
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  House,
  MousePointer2,
  X
} from 'lucide-react';
import HouseScene from './components/HouseScene';
import { rooms } from './data';

const DRIVE_LINK =
  'https://drive.google.com/drive/folders/12P43bfpDrQa52wAQiJ7vfknZs5ZHcogV?usp=drive_link';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [activeArtwork, setActiveArtwork] = useState(null);

  const openRoom = (room) => {
    setSelected(room);
    setEntered(true);
  };

  const closeRoom = () => {
    setSelected(null);
    setActiveArtwork(null);
  };

  const enterHouse = () => {
    setEntered(true);
    setSelected(null);

    requestAnimationFrame(() => {
      document.getElementById('house')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  };

  const moveProject = (direction) => {
    if (!selected || !activeArtwork || !Array.isArray(selected.projects)) return;

    const index = selected.projects.findIndex(
      project => project.title === activeArtwork.title
    );

    const next =
      (index + direction + selected.projects.length) %
      selected.projects.length;

    setActiveArtwork(selected.projects[next]);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveArtwork(null);
        setShowGuide(false);
        setSelected(null);
      }

      if (activeArtwork && event.key === 'ArrowRight') moveProject(1);
      if (activeArtwork && event.key === 'ArrowLeft') moveProject(-1);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArtwork, selected]);

  return (
    <main className="site-shell">

      {/* NAVIGATION */}
      <header className="topbar">
        <a
          className="wordmark"
          href="#top"
          onClick={() => {
            setEntered(false);
            closeRoom();
          }}
        >
          AATIR<span>.</span>
        </a>

        <div className="topbar-center">
          THE CREATIVE HOUSE <i>—</i> EST. 2026
        </div>

        <div className="topbar-actions">
          <a
            className="text-button"
            href={DRIVE_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            MORE WORK <ArrowUpRight size={15} />
          </a>

          <button
            className="text-button"
            onClick={() => setShowGuide(true)}
          >
            HOW TO EXPLORE <ArrowUpRight size={15} />
          </button>
        </div>
      </header>

      {/* INTRO */}
      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            INDEPENDENT GRAPHIC DESIGNER & DIGITAL CREATIVE
          </p>

          <h1>
            {entered ? (
              <>Explore my<br /><em>creative world.</em></>
            ) : (
              <>Welcome to<br /><em>my creative house.</em></>
            )}
          </h1>

          <p className="intro-description">
            I’m Aatir Hashmi — a graphic and digital designer.
            Step inside to explore interfaces, campaigns, content
            design, packaging and movie-inspired artwork, all
            gathered in one little creative world.
          </p>

          <div className="intro-actions">
            <button
              className="primary-button"
              onClick={enterHouse}
            >
              {entered ? 'EXPLORE THE ROOMS' : 'ENTER THE HOUSE'}
              <ArrowUpRight size={17} />
            </button>

            <a
              className="text-button"
              href={DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW LATEST WORK <ArrowUpRight size={15} />
            </a>

            <span className="small-note">
              A PORTFOLIO BY AATIR HASHMI
            </span>
          </div>
        </div>

        <div className="house-kicker">
          <span>01 / 06</span>
          <span>THE HOUSE IS OPEN</span>
        </div>
      </section>

      {/* 3D HOUSE */}
      <section
        id="house"
        className="house-section"
        aria-label="Interactive 3D portfolio house"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">TAKE A LOOK AROUND</p>
            <h2>
              The rooms <em>are yours to explore.</em>
            </h2>
          </div>

          <p className="section-side-note">
            Choose a room, follow the camera<br />
            and explore the work inside.
          </p>
        </div>

        <div className="house-stage">
          <HouseScene
            selected={selected}
            onSelect={openRoom}
          />

          <div className="stage-caption">
            <span>FIG. 01</span>
            <span>AN OPEN-PLAN CREATIVE HOUSE</span>
            <span>DELHI, INDIA</span>
          </div>

          <div className="room-index">
            {rooms.map(room => (
              <button
                key={room.id}
                className={selected?.id === room.id ? 'active' : ''}
                onClick={() => openRoom(room)}
              >
                <span>{room.number}</span>
                {room.name}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM STRIP */}
      <section className="bottom-strip">
        <div>
          <span className="eyebrow">MY CREATIVE PRACTICE</span>
          <p>
            Good design makes people <em>feel something.</em>
          </p>
        </div>

        <div className="bottom-meta">
          GRAPHIC DESIGN <b>✳</b> UI / UX <b>✳</b> VISUAL STORYTELLING
        </div>
      </section>

      <AnimatePresence>

        {/* ROOM PROJECT PANEL */}
        {selected && (
          <motion.div
            className="room-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="room-panel"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.name} projects`}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <div className="panel-top">
                <span>
                  ROOM {selected.number} / THE CREATIVE HOUSE
                </span>

                <button
                  className="icon-button"
                  onClick={closeRoom}
                  aria-label="Close room"
                >
                  <X size={19} />
                </button>
              </div>

              <p className="eyebrow">{selected.short}</p>
              <h2>{selected.name}<span>.</span></h2>
              <p className="panel-description">
                {selected.description}
              </p>

              <div className="project-list-heading">
                <span>PROJECTS & PRACTICE</span>
                <span>
                  {String(selected.projects.length).padStart(2, '0')} ITEMS
                </span>
              </div>

              {[
                'posters',
                'digital',
                'content',
                'packaging',
                'movie-music'
              ].includes(selected.id) ? (
                <div className="poster-grid">
                  {selected.projects.map((project, i) => (
                    <button
                      className={`poster-card ${
                        selected.id === 'digital'
                          ? 'uiux-card'
                          : selected.id === 'content'
                            ? 'content-card'
                            : selected.id === 'packaging'
                              ? 'packaging-card'
                              : ''
                      }`}
                      key={project.title}
                      onClick={() => setActiveArtwork(project)}
                    >
                      <div className="poster-image-wrap">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                        />

                        <span className="poster-view">
                          VIEW PROJECT <ArrowUpRight size={13} />
                        </span>
                      </div>

                      <div className="poster-card-copy">
                        <span>
                          {String(i + 1).padStart(2, '0')} / {project.type}
                        </span>
                        <h3>{project.title}</h3>
                        <p>{project.tool}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="project-list">
                  {selected.projects.map((project, i) => (
                    <div
                      className="project-row"
                      key={
                        typeof project === 'string'
                          ? project
                          : project.title
                      }
                    >
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <p>
                        {typeof project === 'string'
                          ? project
                          : project.title}
                      </p>
                      <ArrowUpRight size={16} />
                    </div>
                  ))}
                </div>
              )}

              {selected.id === 'about' && (
                <div className="about-contact-card">
                  <p className="eyebrow">A LITTLE ABOUT ME</p>

                  <h3>
                    Designing with curiosity, clarity & character.
                  </h3>

                  <p>
                    I’m Aatir Hashmi, a graphic and digital designer
                    interested in visual identities, thoughtful
                    interfaces and expressive communication. I enjoy
                    turning ideas into clear, considered visual experiences.
                  </p>

                  <div className="about-tool-tags">
                    <span>FIGMA</span>
                    <span>PHOTOSHOP</span>
                    <span>CANVA</span>
                    <span>UI / UX</span>
                  </div>

                  <a
                    href="mailto:aatirhashmi687@gmail.com"
                    className="about-contact-link"
                  >
                    LET’S WORK TOGETHER <ArrowUpRight size={15} />
                  </a>
                </div>
              )}

              <button
                className="back-button"
                onClick={closeRoom}
              >
                <ArrowLeft size={16} /> BACK TO THE HOUSE
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ARTWORK MODAL */}
        {activeArtwork && (
          <motion.div
            className="artwork-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArtwork(null)}
          >
            <motion.div
              className="artwork-modal"
              role="dialog"
              aria-modal="true"
              aria-label={activeArtwork.title}
              initial={{ y: 20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="icon-button artwork-close"
                onClick={() => setActiveArtwork(null)}
                aria-label="Close artwork"
              >
                <X size={19} />
              </button>

              <div className="artwork-media">
                {activeArtwork.video && (
                  <video
                    className="artwork-video"
                    controls
                    playsInline
                    preload="metadata"
                    poster={activeArtwork.image}
                  >
                    <source
                      src={activeArtwork.video}
                      type="video/mp4"
                    />
                    Your browser does not support the video element.
                  </video>
                )}

                <img
                  src={activeArtwork.image}
                  alt={`${activeArtwork.title} project preview`}
                  className={
                    activeArtwork.video
                      ? 'artwork-secondary-image'
                      : ''
                  }
                />
              </div>

              <div className="artwork-info">
                <div className="case-study-kicker">
                  <span>PROJECT FILE</span>
                  <span>
                    {selected?.number || '—'} / {selected?.name || 'SELECTED WORK'}
                  </span>
                </div>

                <p className="eyebrow">{activeArtwork.type}</p>
                <h3>{activeArtwork.title}</h3>

                <div className="case-study-section">
                  <span>OVERVIEW</span>
                  <p>{activeArtwork.description}</p>
                </div>

                <div className="case-study-section">
                  <span>DESIGN TOOL / PRACTICE</span>
                  <p>{activeArtwork.tool}</p>
                </div>

                <div className="case-study-footer">
                  <span>
                    {selected?.projects?.length
                      ? `${String(
                          selected.projects.findIndex(
                            p => p.title === activeArtwork.title
                          ) + 1
                        ).padStart(2, '0')} / ${String(
                          selected.projects.length
                        ).padStart(2, '0')} PROJECTS`
                      : 'SELECTED PROJECT'}
                  </span>

                  <div>
                    <button
                      className="project-nav"
                      onClick={() => moveProject(-1)}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={17} />
                    </button>

                    <button
                      className="project-nav"
                      onClick={() => moveProject(1)}
                      aria-label="Next project"
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                </div>

                <button
                  className="case-study-contact"
                  onClick={() => {
                    window.location.href =
                      'mailto:aatirhashmi687@gmail.com';
                  }}
                >
                  DISCUSS A PROJECT <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* HOW TO EXPLORE */}
        {showGuide && (
          <motion.div
            className="guide-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGuide(false)}
          >
            <motion.div
              className="guide-card"
              role="dialog"
              aria-modal="true"
              aria-label="How to explore the portfolio"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="icon-button guide-close"
                onClick={() => setShowGuide(false)}
              >
                <X size={19} />
              </button>

              <p className="eyebrow">A QUICK LITTLE GUIDE</p>
              <h2>
                Make yourself<br />
                <em>at home.</em>
              </h2>

              <div className="guide-step">
                <MousePointer2 />
                <div>
                  <b>Choose a room</b>
                  <p>
                    Click a room in the 3D house or use the room index.
                  </p>
                </div>
              </div>

              <div className="guide-step">
                <House />
                <div>
                  <b>Look around</b>
                  <p>
                    Drag to rotate the house and scroll to zoom in or out.
                  </p>
                </div>
              </div>

              <div className="guide-step">
                <ArrowDownRight />
                <div>
                  <b>Explore the work</b>
                  <p>
                    Each room introduces a different part of my creative practice.
                  </p>
                </div>
              </div>

              <button
                className="primary-button guide-done"
                onClick={() => setShowGuide(false)}
              >
                GOT IT <ArrowUpRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* FOOTER */}
      <footer>
        <span>© 2026 AATIR HASHMI</span>
        <span>MADE WITH CURIOSITY IN DELHI</span>
        <a href="mailto:aatirhashmi687@gmail.com">
          SAY HELLO <ArrowUpRight size={13} />
        </a>
      </footer>

    </main>
  );
}
