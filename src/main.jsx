import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import './style.css';

const blogs = [
  {
    n: '01',
    title: 'Little things, big feelings',
    tag: 'MY FIRST PERSONAL BLOG IN CANVA',
    desc: 'A corner for thoughts, tiny discoveries and stories worth keeping.',
    img: '/images/blog-1.jpg',
    link: 'https://www.canva.com/design/DAGoSv77nJ0/omaEkFtBRutCjj8kHmgy-w/view'
  },
  {
    n: '02',
    title: 'A moodboard of ideas',
    tag: 'CREATIVE JOURNAL',
    desc: 'Collecting colours, visual inspiration and things that make me curious.',
    img: '/images/blog-2.jpeg',
    link: '#'
  }
];

const characters = [
  {
    name: 'Sia',
    desc: 'Soft heart. Loud imagination.',
    img: '/images/character-1.png'
  },
  {
    name: 'Sia 2.0',
    desc: 'A little chaotic, always iconic.',
    img: '/images/character-2.png'
  },
  {
    name: 'Pirate Alex',
    desc: 'Bringing a little light everywhere.',
    img: '/images/character-3.jpg'
  }
];

// Your actual video files
const aiFilm = {
  title: 'AI Character Film',
  subtitle: 'KLING AI · CHARACTER ANIMATION',
  src: '/videos/kling-showcase.mp4'
};

const motionExperiment = {
  title: 'A Moment in Motion',
  subtitle: 'PIXVERSE V7 · AI VIDEO GENERATION',
  src: '/videos/PixVerse_Pixverse-v7-flash_Image_Text_480P_The.mp4'
};

// Reusable scroll reveal animation
function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up'
}) {
  const directions = {
    up: { y: 55, x: 0 },
    left: { y: 0, x: -45 },
    right: { y: 0, x: 45 },
    down: { y: -45, x: 0 }
  };

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...directions[direction]
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.18
      }}
      transition={{
        duration: 1,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

function VideoShowcase({ video, label }) {
  return (
    <Reveal className="video-card">
      <div className="video-frame">
        <video
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="auto"
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play();
          }}
          onError={() => console.error('Video not found:', video.src)}
        />
        <span className="video-label">{label}</span>
      </div>

      <div className="video-info">
        <span>{video.subtitle}</span>
        <h3>{video.title}</h3>
      </div>
    </Reveal>
  );
}

/* =====================================
   PIECE BY PIECE — PUZZLE GAME
===================================== */

function PieceByPiece() {
  const [size, setSize] = React.useState(3);
  const [board, setBoard] = React.useState([]);
  const [selected, setSelected] = React.useState(null);
  const [moves, setMoves] = React.useState(0);
  const [seconds, setSeconds] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [won, setWon] = React.useState(false);
  const [picture, setPicture] = React.useState('/images/character-1.png');

  const pictures = [
    { name: 'Daydreamer', src: '/images/character-1.png' },
    { name: 'Main Character', src: '/images/character-2.png' },
    { name: 'Sunshine', src: '/images/character-3.jpg' }
  ];

  function shufflePieces(n) {
    const pieces = Array.from(
      { length: n * n },
      (_, i) => i
    );

    // Fisher-Yates shuffle
    for (let i = pieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    // Ensure the puzzle isn't already solved
    if (pieces.every((piece, i) => piece === i)) {
      [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
    }

    return pieces;
  }

  function startGame(n = size, img = picture) {
    setSize(n);
    setPicture(img);
    setBoard(shufflePieces(n));
    setSelected(null);
    setMoves(0);
    setSeconds(0);
    setWon(false);
    setPlaying(true);
  }

  React.useEffect(() => {
    if (!playing || won) return;

    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [playing, won]);

  function handleTileClick(index) {
    if (!playing || won) return;

    if (selected === null) {
      setSelected(index);
      return;
    }

    if (selected === index) {
      setSelected(null);
      return;
    }

    const updated = [...board];

    [updated[selected], updated[index]] = [
      updated[index],
      updated[selected]
    ];

    setBoard(updated);
    setMoves(m => m + 1);
    setSelected(null);

    if (updated.every((piece, i) => piece === i)) {
      setWon(true);
      setPlaying(false);
    }
  }

  const formattedTime =
    `${String(Math.floor(seconds / 60)).padStart(2, '0')}:` +
    `${String(seconds % 60).padStart(2, '0')}`;

  const difficulties = [
    { size: 3, label: 'Easy', pieces: '9 pieces' },
    { size: 4, label: 'Medium', pieces: '16 pieces' },
    { size: 5, label: 'Hard', pieces: '25 pieces' }
  ];

  return (
    <section className="puzzle-section" id="puzzle">
      <div className="puzzle-kicker">
        07 / A LITTLE BRAIN BREAK ✳
      </div>

      <div className="puzzle-heading">
        <div>
          <p className="puzzle-script">
            a little game, a little magic
          </p>

          <h2>
            Piece by <em>piece.</em>
          </h2>

          <p className="puzzle-description">
            A tiny puzzle made with love.
            Can you put my little world back together?
          </p>
        </div>

        <div className="puzzle-flower">✿</div>
      </div>

      <div className="puzzle-container">

        <div className="puzzle-top">
          <div>
            <span className="puzzle-small-label">
              CHOOSE YOUR LITTLE FRIEND
            </span>

            <div className="puzzle-characters">
              {pictures.map(p => (
                <button
                  key={p.src}
                  className={`puzzle-character ${
                    picture === p.src ? 'active' : ''
                  }`}
                  onClick={() => startGame(size, p.src)}
                  disabled={!board.length}
                  title={p.name}
                >
                  <img src={p.src} alt={p.name} />
                </button>
              ))}
            </div>
          </div>

          <div className="puzzle-difficulty">
            <span className="puzzle-small-label">
              DIFFICULTY
            </span>

            <div className="difficulty-options">
              {difficulties.map(d => (
                <button
                  key={d.size}
                  className={size === d.size ? 'active' : ''}
                  onClick={() => startGame(d.size)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="puzzle-game-area">

          <div className="puzzle-stats">
            <div>
              <span>TIME</span>
              <strong>{formattedTime}</strong>
            </div>

            <div>
              <span>MOVES</span>
              <strong>{moves}</strong>
            </div>

            <div>
              <span>PIECES</span>
              <strong>{size * size}</strong>
            </div>
          </div>

          <div
            className={`puzzle-board ${won ? 'puzzle-won' : ''}`}
            style={{
              gridTemplateColumns: `repeat(${size}, 1fr)`
            }}
          >
            {board.map((piece, index) => {
              const row = Math.floor(piece / size);
              const col = piece % size;

              return (
                <button
                  key={index}
                  className={`puzzle-tile ${
                    selected === index ? 'selected' : ''
                  }`}
                  onClick={() => handleTileClick(index)}
                  disabled={!playing || won}
                  style={{
                    backgroundImage: `url("${picture}")`,
                    backgroundSize: `${size * 100}% ${size * 100}%`,
                    backgroundPosition: `${
                      size === 1 ? 0 : (col / (size - 1)) * 100
                    }% ${
                      size === 1 ? 0 : (row / (size - 1)) * 100
                    }%`
                  }}
                  aria-label={`Puzzle piece ${index + 1}`}
                >
                  {selected === index && (
                    <span className="tile-selected-mark">✳</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="puzzle-instructions">
            {won ? (
              <div className="puzzle-success">
                <span>✿</span>
                <h3>You did it!</h3>
                <p>You put the little world back together.</p>
                <p>{moves} moves · {formattedTime}</p>
              </div>
            ) : !playing ? (
              <p>Choose your difficulty and start your adventure ✨</p>
            ) : (
              <p>Click two pieces to swap their positions ✿</p>
            )}
          </div>

          <div className="puzzle-actions">
            <button
              className="puzzle-start"
              onClick={() => startGame()}
            >
              {won ? 'PLAY AGAIN ✳' : playing ? 'SHUFFLE AGAIN ✳' : 'START PLAYING ✳'}
            </button>

            <button
              className="puzzle-reset"
              onClick={() => startGame()}
            >
              <span>↻</span> RESTART
            </button>
          </div>
        </div>

        <div className="puzzle-bottom-note">
          <span>MADE OF LITTLE PIECES & BIG IMAGINATION</span>
          <span>HAVE FUN ✿</span>
        </div>
      </div>
    </section>
  );
}


/* =====================================
   MY PROJECTS — CLOUD CANDY
===================================== */

const GAME_URL = '/games/cloud-candy.html';

function MyProjects() {
  const [open, setOpen] = React.useState(false);

  return (
    <section className="projects section" id="projects">
      <Reveal>
        <div className="section-kicker">02 / MY PROJECTS</div>
      </Reveal>

      <div className="section-head">
        <Reveal>
          <h2>Play what I <em>made.</em></h2>
        </Reveal>

        <Reveal direction="right">
          <span className="side-note">
            My 3D character,
            <br />
            now inside a game.
          </span>
        </Reveal>
      </div>

      <Reveal>
        <article className="project-card">
          <div className="project-stage">
            {open ? (
              <iframe src={GAME_URL} title="Cloud Candy game" />
            ) : (
              <button
                className="project-cover"
                onClick={() => setOpen(true)}
                aria-label="Play Cloud Candy"
              >
                <picture>
                  <source
                    media="(max-width: 600px)"
                    srcSet="/images/cloud-candy-cover-mobile.jpg"
                  />
                  <img src="/images/cloud-candy-cover.jpg" alt="Cloud Candy gameplay" />
                </picture>
                <span>▶ PLAY GAME</span>
              </button>
            )}
          </div>

          <div className="project-info">
            <div>
              <span className="project-tag">
                3D GAME · MESHY AI CHARACTER · THREE.JS · AI-ASSISTED BUILD
              </span>
              <h3>Cloud Candy</h3>
              <p>
                A two-level 3D candy match game in a pastel sky. Clear a level
                and my character smiles and jumps.
              </p>
            </div>

            <div className="project-actions">
              {open && (
                <button onClick={() => setOpen(false)}>CLOSE GAME</button>
              )}
              <a href={GAME_URL} target="_blank" rel="noopener noreferrer">
                FULL SCREEN <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}


function App() {
  return (
    <>
      <nav className="nav">
        <a className="brand" href="#home">K<span>✳</span></a>

        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#film">AI Film</a>
          <a href="#motion">Motion</a>
          <a href="#characters">Characters</a>
          <a href="#journal">Journal</a>
          <a href="#contact">Say hello ↗</a>
          <a href="#puzzle">Puzzle</a>

        </div>

        <button className="menubtn" aria-label="Menu">
          <Menu />
        </button>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-top">
            <span className="eyebrow">
              <i /> CREATIVE PORTFOLIO · 2026
            </span>

            <span className="hero-note">
              A little corner of the internet
              <br />
              that feels like me.
            </span>
          </div>

          <div className="hero-copy">
            <Reveal>
              <p className="script">hey, I'm</p>
            </Reveal>

            <Reveal delay={0.15}>
              <h1>
                Khushi<span className="star">✳</span>
                <br />
                <em>Manikpuri.</em>
              </h1>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="intro">
                I make things, collect ideas
                <br />
                and turn imagination into something real.
              </p>
            </Reveal>

            <Reveal delay={0.45}>
              <a className="round-link" href="#about">
                <ArrowDown size={20} />
              </a>
            </Reveal>
          </div>

          <div className="portrait-wrap">
            <motion.div
              className="portrait-frame"
              initial={{ opacity: 0, scale: 0.94, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              <img
                src="/images/khushi.jpg"
                alt="Khushi portrait"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  console.error('Khushi photo not found');
                }}
              />
            </motion.div>

            <div className="orbit orbit-one">
              CONFIDENT · CURIOUS · CREATIVE
            </div>
            <div className="orbit orbit-two">MADE OF IDEAS ✳</div>

            <motion.span
              className="float f1"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              soft heart,
              <br />
              strong mind.
            </motion.span>

            <motion.span
              className="float f2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              ✨ main character energy
            </motion.span>

            <motion.span
              className="float f3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              dream it. make it.
            </motion.span>

            <span className="doodle">✳</span>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE ↓</span>
            <span>BASED IN INDIA · OPEN TO IDEAS</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <Reveal>
            <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
          </Reveal>

          <div className="about-grid">
            <Reveal direction="left">
              <h2>
                Curious by nature.
                <br />
                <em>Creative by choice.</em>
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.15}>
              <div>
                <p className="about-text">
                  I'm Khushi — a builder, storyteller and forever learner.
                  I love exploring the space where technology meets
                  creativity, and making things that feel thoughtful,
                  playful and a little unexpected.
                </p>

                <p className="muted">
                  This portfolio is my digital scrapbook: experiments,
                  firsts, ideas and characters that make me smile.
                </p>

                <a className="text-link" href="#contact">
                  LET'S CONNECT <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* MY PROJECTS */}
        <MyProjects />

        {/* AI FILM — FIRST VIDEO SECTION */}
        <section className="film-section section" id="film">
          <Reveal>
            <div className="section-kicker">03 / FEATURED AI FILM</div>
          </Reveal>

          <div className="film-heading">
            <Reveal>
              <p className="script">a little imagination, a little magic ✳</p>
              <h2>
                From imagination
                <br />
                <em>to the screen.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.2} direction="right">
              <p className="motion-description">
                Exploring character storytelling through AI-generated
                visuals and animation.
              </p>
            </Reveal>
          </div>

          <VideoShowcase video={aiFilm} label="✳ FEATURED AI FILM" />

          <Reveal>
            <div className="motion-footer">
              <span>AI GENERATION · CHARACTER STORYTELLING</span>
              <span>01 / FEATURED WORK</span>
            </div>
          </Reveal>
        </section>

        {/* MOTION EXPERIMENTS — SECOND VIDEO SECTION */}
        <section className="motion-section section" id="motion">
          <Reveal>
            <div className="section-kicker">04 / MOTION EXPERIMENTS</div>
          </Reveal>

          <div className="motion-heading">
            <Reveal>
              <p className="script">little experiments in motion ✳</p>
              <h2>
                Playing with
                <br />
                <em>movement.</em>
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.2}>
              <p className="motion-description">
                Trying new visual styles, AI video tools and ways to bring
                creative ideas to life.
              </p>
            </Reveal>
          </div>

          <VideoShowcase
            video={motionExperiment}
            label="✳ MOTION EXPERIMENT · 01"
          />

          <Reveal>
            <div className="motion-footer">
              <span>PIXVERSE · VISUAL EXPERIMENTATION</span>
              <span>MORE EXPERIMENTS TO COME ↗</span>
            </div>
          </Reveal>
        </section>

        {/* CHARACTERS */}
        <section className="characters section" id="characters">
          <Reveal>
            <div className="section-kicker">05 / MY LITTLE UNIVERSE</div>
          </Reveal>

          <div className="section-head">
            <Reveal>
              <h2>Meet the <em>characters.</em></h2>
            </Reveal>

            <Reveal direction="right">
              <span className="side-note">
                Imaginary friends,
                <br />
                real personality.
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className="drag-hint">
              ✦ Psst... grab my little friends and move them around!
            </p>
          </Reveal>

          <div className="character-grid">
            {characters.map((c, i) => (
              <motion.article
                className={`character c${i}`}
                key={c.name}
                drag
                dragMomentum={false}
                dragElastic={0.12}
                whileHover={{ y: -10, scale: 1.03 }}
                whileDrag={{ scale: 1.08, rotate: 4, zIndex: 20 }}
                style={{ cursor: 'grab', touchAction: 'none' }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <div className="character-art">
                  <img
                    src={c.img}
                    alt={c.name}
                    draggable="false"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="char-placeholder">✳</span>
                </div>

                <div className="character-info">
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                  <span className="character-label">✦ MY CREATION</span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* JOURNAL */}
        <section className="journal section" id="journal">
          <Reveal>
            <div className="section-kicker">06 / THE JOURNAL</div>
          </Reveal>

          <div className="section-head">
            <Reveal>
              <h2>
                Words, <em>moments</em>
                <br />
                & little stories.
              </h2>
            </Reveal>

            <Reveal direction="right">
              <span className="side-note">
                A few pages from
                <br />
                my creative brain ↘
              </span>
            </Reveal>
          </div>

          <div className="blog-grid">
            {blogs.map((b, i) => (
              <Reveal key={b.n} delay={i * 0.15}>
                <motion.article
                  className="blog-card"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="blog-img">
                    <img
                      src={b.img}
                      alt={b.title}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        console.error('Missing blog image:', b.img);
                      }}
                    />
                    <span className="number">{b.n}</span>
                  </div>

                  <div className="blog-meta">
                    {b.tag}
                    <ArrowUpRight size={17} />
                  </div>

                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>

                  {b.link !== '#' && (
                    <a
                      href={b.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      VIEW MY BLOG <ArrowUpRight size={16} />
                    </a>
                  )}
                </motion.article>
              </Reveal>
            ))}
          </div>
        </section>

{/* PUZZLE GAME */}
<Reveal>
  <PieceByPiece />
</Reveal>


        {/* CONTACT */}
        <section className="contact section" id="contact">
          <Reveal>
            <div className="section-kicker">08 / YOUR TURN</div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="script">have an idea?</p>
          </Reveal>

          <Reveal delay={0.2}>
            <h2>
              Let's make
              <br />
              <em>something lovely.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.3}>
            <a
            href="mailto:khushimanikpuri915@gmail.com?subject=Hello%20Khushi!&body=Hi%20Khushi,%0A%0AI%20visited%20your%20portfolio%20and%20would%20love%20to%20connect!"
            className="say-hello">
              Say Hello <span>↗</span>
              </a>
          </Reveal>

          <div className="contact-foot">
            <span>KHUSHI MANIKPURI © 2026</span>
            <span>MADE WITH CURIOSITY & ✳</span>
          </div>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);