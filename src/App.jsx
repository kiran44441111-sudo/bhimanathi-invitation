
import { useEffect, useRef, useState } from 'react'
import './App.css'

// ======================================
// PAGE 2 - SCRATCH TO REVEAL COUPLE PHOTO
// ======================================

function ScratchPhoto() {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')

    canvas.width = 900
    canvas.height = 600

    const gradient = ctx.createLinearGradient(0, 0, 900, 600)
    gradient.addColorStop(0, '#ead9ad')
    gradient.addColorStop(0.5, '#bd9149')
    gradient.addColorStop(1, '#ead9ad')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 900, 600)

    ctx.strokeStyle = 'rgba(255,255,255,0.8)'
    ctx.lineWidth = 5
    ctx.strokeRect(15, 15, 870, 570)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#fffaf0'
    ctx.font = 'bold 38px Georgia'
    ctx.fillText('✧ SCRATCH TO REVEAL ✧', 450, 280)

    ctx.font = '25px Georgia'
    ctx.fillText('A beautiful moment awaits', 450, 335)
  }, [])

  function getPosition(event) {
    const rect = canvasRef.current.getBoundingClientRect()

    return {
      x: (event.clientX - rect.left) * (900 / rect.width),
      y: (event.clientY - rect.top) * (600 / rect.height),
    }
  }

  function scratch(event) {
    if (!drawingRef.current || revealed) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { x, y } = getPosition(event)

    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 38, 0, Math.PI * 2)
    ctx.fill()

    const pixels = ctx.getImageData(0, 0, 900, 600).data
    let transparent = 0
    let total = 0

    for (let i = 3; i < pixels.length; i += 64) {
      total++
      if (pixels[i] < 30) transparent++
    }

    if (transparent / total > 0.40) {
      ctx.clearRect(0, 0, 900, 600)
      setRevealed(true)
    }
  }

  function startScratch(event) {
    if (revealed) return

    drawingRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    scratch(event)
  }

  function stopScratch() {
    drawingRef.current = false
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '3 / 2',
        overflow: 'hidden',
        borderRadius: '12px',
        touchAction: 'none',
        boxShadow: '0 8px 24px rgba(80,40,20,0.2)',
      }}
    >
      <img
        src="/images/couple.JPG"
        alt="Kiran Sree and Srikanth"
        draggable="false"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          objectFit: 'cover',
        }}
      />

      {!revealed && (
        <canvas
          ref={canvasRef}
          onPointerDown={startScratch}
          onPointerMove={scratch}
          onPointerUp={stopScratch}
          onPointerCancel={stopScratch}
          onLostPointerCapture={stopScratch}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            cursor: 'grab',
            touchAction: 'none',
          }}
        />
      )}
    </div>
  )
}

// ======================================
// MAIN INVITATION
// ======================================

export default function App() {
  const audioRef = useRef(null)

  const [started, setStarted] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicVolume, setMusicVolume] = useState(0.35)

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Subham+AC+Banquet+Hall+Magadha+Towers+Zamistanpur+Ramnagar+Hyderabad'

  // START MUSIC WHEN GUEST TAPS
  function enterInvitation() {
    const audio = audioRef.current

    if (!audio) return

    audio.volume = musicVolume

    const playPromise = audio.play()
    setStarted(true)

    if (playPromise) {
      playPromise
        .then(() => setMusicPlaying(true))
        .catch((error) => {
          console.error('Music playback error:', error)
          setMusicPlaying(false)
        })
    }
  }

  // MUSIC PLAY / PAUSE
  function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      audio.volume = musicVolume

      audio.play()
        .then(() => setMusicPlaying(true))
        .catch((error) => console.error('Music error:', error))
    } else {
      audio.pause()
      setMusicPlaying(false)
    }
  }

  // MUSIC VOLUME
  function changeVolume(event) {
    const volume = Number(event.target.value)

    setMusicVolume(volume)

    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }

  return (
    <main className="invitation">

      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src="/music/bgm.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* =================================
          ENTRANCE SCREEN - FAMILY PHOTO
          FULL PHOTO + BLURRED BACKGROUND
      ================================= */}

      {!started && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            backgroundColor: '#241916',
          }}
        >

          {/* BLURRED BACKGROUND PHOTO */}
          <div
            style={{
              position: 'absolute',
              inset: '-20px',
              backgroundImage: "url('/images/family.JPG')",
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(12px) brightness(0.55)',
              transform: 'scale(1.05)',
            }}
          />

          {/* COMPLETE FAMILY PHOTO - NO CROPPING */}
          <img
            src="/images/family.JPG"
            alt="Bhimanathi family"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              display: 'block',
            }}
          />

          {/* ONLY TAP BUTTON */}
          <button
            type="button"
            onClick={enterInvitation}
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '18px 38px',
              minWidth: '230px',
              background: 'rgba(255,248,235,0.28)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,240,210,0.85)',
              borderRadius: '8px',
              color: '#fffaf0',
              fontFamily: "'Playfair Display', serif",
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '2px',
              cursor: 'pointer',
              boxShadow: '0 5px 25px rgba(0,0,0,0.18)',
            }}
          >
            ♫ &nbsp; TAP TO OPEN &nbsp; ♡
          </button>

        </div>
      )}

      {/* MUSIC CONTROL */}
      {started && (
        <div
          style={{
            position: 'fixed',
            right: '12px',
            bottom: '14px',
            zIndex: 10000,
            width: '175px',
            padding: '10px',
            boxSizing: 'border-box',
            background: 'rgba(255,250,241,0.96)',
            border: '1px solid #c9942a',
            borderRadius: '12px',
            boxShadow: '0 2px 12px #0002',
          }}
        >
          <button
            type="button"
            onClick={toggleMusic}
            style={{
              width: '100%',
              padding: '9px',
              background: '#5a3200',
              color: 'white',
              border: 0,
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            {musicPlaying ? 'Ⅱ Pause music' : '▶ Play music'}
          </button>

          <label
            htmlFor="background-volume"
            style={{
              display: 'block',
              marginTop: '8px',
              fontSize: '12px',
            }}
          >
            Music volume: {Math.round(musicVolume * 100)}%
          </label>

          <input
            id="background-volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={musicVolume}
            onChange={changeVolume}
            style={{ width: '100%' }}
          />
        </div>
      )}

      {/* =================================
          PAGE 1 - MOM AND DAD
          SHASTIPURTI CELEBRATION
      ================================= */}

      <section className="page shastipurti-page">
        <div className="invitation-card">

          <p className="eyebrow">
            WITH THE BLESSINGS OF THE ALMIGHTY
          </p>

          {/* SMALLER SCRIPT HEADING */}
          <h1
            className="script-heading"
            style={{
              fontSize: 'clamp(25px, 4vw, 36px)',
              lineHeight: 1.3,
              marginBottom: '18px',
            }}
          >
            A Celebration of a Beautiful Journey
          </h1>

          <div className="gold-line" />

          {/* HIGHLIGHTED MAIN HEADING */}
          <div
            className="shastipurti-title-wrapper"
            style={{
              margin: '25px auto',
              padding: '18px 12px',
              background:
                'linear-gradient(135deg, #fff5df, #f1dfbd, #fff8e9)',
              border: '2px solid #b58a43',
              outline: '1px solid #d9bd83',
              outlineOffset: '4px',
              borderRadius: '5px',
              boxShadow: '0 5px 18px rgba(120,75,25,0.15)',
            }}
          >
            <h2
              className="shastipurti-title"
              style={{
                fontSize: 'clamp(25px, 5vw, 38px)',
                color: '#71343b',
                fontWeight: 700,
                letterSpacing: '2px',
                lineHeight: 1.3,
                textAlign: 'center',
                margin: 0,
              }}
            >
              SHASTIPURTI CELEBRATION
            </h2>
          </div>

          {/* LARGE MOM AND DAD PHOTO */}
          <div
            className="family-photo"
            style={{
              width: '100%',
              maxWidth: '900px',
              height: 'auto',
              margin: '25px auto',
              overflow: 'hidden',
            }}
          >
            <img
              src="/images/mom&dad.png"
              alt="Mom and Dad"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: 'none',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>

          <h2 className="main-heading">
            Togetherness, Love & Blessings
          </h2>

          <p className="invitation-message">
            With immense happiness and gratitude, we cordially
            invite you and your family to join us in celebrating
            the auspicious occasion of our Shastipurti.
          </p>

          <p className="invitation-message">
            Your gracious presence and blessings will make
            this celebration truly memorable.
          </p>

        </div>
      </section>

      {/* =================================
          PAGE 2 - WEDDING RECEPTION
      ================================= */}

      <section className="page reception-page">
        <div className="invitation-card reception-card">

          <p className="eyebrow">
            WITH THE BLESSINGS OF THE ALMIGHTY
          </p>

          <h1 className="script-heading">
            Wedding Reception
          </h1>

          <div className="gold-line" />

          <p className="invitation-message">
            We joyfully invite you and your family to grace
            the wedding reception of our beloved daughter.
          </p>

          <div className="gold-line" />

          <h2 className="bride-name">
            CHI. SOW. KIRAN SREE
          </h2>

          <p className="weds">
            Weds
          </p>

          <h2 className="groom-name">
            CHI. SRIKANTH
          </h2>

          <div className="gold-line" />

          <h2 className="event-section-title">
            SHASTIPURTI & RECEPTION DATE & TIME
          </h2>

          <h3 className="event-date">
            04 DECEMBER 2026
          </h3>

          <p className="event-time">
            FRIDAY · 7:00 PM ONWARDS
          </p>

          <div className="gold-line" />

          <h2 className="main-heading">
            VENUE
          </h2>

          <h3 className="venue-name">
            Subham A/C Banquet Hall
          </h3>

          <p className="venue-address">
            2nd Floor, Magadha Towers, H. No. 1,
            Opposite Union Bank, Zamistanpur,
            Ramnagar, Hyderabad, Telangana – 500044.
          </p>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-button"
          >
            📍 VIEW LOCATION ON GOOGLE MAPS
          </a>

          <div className="gold-line" />

          {/* SCRATCH TO REVEAL COUPLE PHOTO */}
          <ScratchPhoto />

          <h2 className="main-heading">
            A Celebration Made Special With You
          </h2>

          <p className="invitation-message">
            We look forward to celebrating this special
            occasion with you and your family.
          </p>

          <div className="gold-line" />

          <p className="parents-label">
            WITH WARM REGARDS
          </p>

          <h3 className="parents-name">
            Smt. Jaya Sree & Sri. B. Surya Kiran
          </h3>

          <p className="family-name">
            BHIMANATHI FAMILY INVITES YOU
          </p>

          <div className="ornament bottom-ornament">
            ❧ ✧ ❧
          </div>

        </div>
      </section>

    </main>
  )
}
