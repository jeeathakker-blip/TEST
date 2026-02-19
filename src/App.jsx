import { useState } from 'react'

const STICKY_NOTES = [
  { text: 'BRAINSTORM\nIDEAS HERE', bg: '#fef08a', border: '#ca8a04', rotate: -3 },
  { text: 'TODO LIST\nGOES HERE', bg: '#bbf7d0', border: '#16a34a', rotate: 1 },
  { text: 'REMEMBER\nTHIS!', bg: '#fecdd3', border: '#e11d48', rotate: 3 },
]

const PANEL_NOTES = [
  { text: '★ PIXEL BOARD\n   ONLINE!', color: '#4ade80' },
  { text: '★ PRESS TAB\n   TO TOGGLE', color: '#facc15' },
  { text: '★ ADD YOUR\n   IDEAS HERE', color: '#f472b6' },
]

export default function App() {
  const [notesOpen, setNotesOpen] = useState(false)

  return (
    <div className="flex h-screen w-screen overflow-hidden">

      {/* ── Corkboard Whiteboard ── */}
      <div
        className="flex-1 h-full flex flex-col overflow-hidden relative"
        style={{
          backgroundColor: '#c8a97e',
          backgroundImage:
            'radial-gradient(circle, rgba(101,67,33,0.35) 1.5px, transparent 1.5px)',
          backgroundSize: '18px 18px',
        }}
      >
        {/* Wooden header bar */}
        <div
          className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{
            backgroundColor: '#8B5E3C',
            borderBottom: '4px solid #000',
            boxShadow: '0 4px 0 #000',
          }}
        >
          <span
            className="text-sm"
            style={{ color: '#fff5e6', textShadow: '2px 2px 0 #000' }}
          >
            📌 PIXEL BOARD
          </span>
          <span className="text-xs" style={{ color: '#ffe4b5', opacity: 0.8 }}>
            v1.0
          </span>
        </div>

        {/* Board content */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
          {/* Sticky notes row */}
          <div className="flex gap-8 flex-wrap justify-center">
            {STICKY_NOTES.map((note, i) => (
              <div key={i} className="relative" style={{ transform: `rotate(${note.rotate}deg)` }}>
                {/* Pin */}
                <div
                  className="absolute left-1/2 -top-3 z-10 text-xl"
                  style={{ transform: 'translateX(-50%)' }}
                >
                  📌
                </div>
                <div
                  style={{
                    backgroundColor: note.bg,
                    border: `4px solid ${note.border}`,
                    boxShadow: '6px 6px 0 #000',
                    padding: '24px 20px',
                    width: '148px',
                    minHeight: '110px',
                  }}
                >
                  <p
                    className="text-xs leading-7"
                    style={{ color: '#1a1a1a', whiteSpace: 'pre-line' }}
                  >
                    {note.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Hint label */}
          <p
            className="text-xs"
            style={{
              color: '#4a2c12',
              textShadow: '1px 1px 0 rgba(255,230,180,0.5)',
              letterSpacing: '1px',
            }}
          >
            {notesOpen ? '← NOTES ARE OPEN' : 'OPEN NOTES →'}
          </p>
        </div>
      </div>

      {/* ── Tab + Notes Panel ── */}
      <div className="flex h-full flex-shrink-0">

        {/* Tab button — always visible */}
        <button
          onClick={() => setNotesOpen(!notesOpen)}
          className="flex-shrink-0 self-center"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            backgroundColor: '#2d1b69',
            color: '#e2e8f0',
            border: '4px solid #000',
            borderLeft: notesOpen ? 'none' : '4px solid #000',
            borderRight: notesOpen ? '4px solid #000' : 'none',
            padding: '20px 10px',
            boxShadow: notesOpen ? '4px 0 0 #000' : '-4px 0 0 #000',
            cursor: 'pointer',
            fontFamily: "'Press Start 2P', cursive",
            fontSize: '9px',
            letterSpacing: '3px',
            userSelect: 'none',
            transition: 'background-color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#3d2b89' }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#2d1b69' }}
        >
          {notesOpen ? '✕ CLOSE' : '📖 NOTES'}
        </button>

        {/* Sliding notes panel */}
        <div
          className="h-full overflow-hidden"
          style={{
            width: notesOpen ? '25vw' : '0',
            minWidth: notesOpen ? '220px' : '0',
            transition: 'width 0.45s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Inner div is always full width so content doesn't squash during animation */}
          <div
            className="h-full overflow-y-auto"
            style={{
              width: '25vw',
              minWidth: '220px',
              backgroundColor: '#0f0f23',
              borderLeft: '4px solid #000',
            }}
          >
            <div className="p-5">
              {/* Panel header */}
              <h2
                className="text-xs mb-6 pb-3"
                style={{
                  color: '#a78bfa',
                  textShadow: '2px 2px 0 #000',
                  borderBottom: '3px solid #a78bfa',
                  letterSpacing: '2px',
                }}
              >
                📖 MY NOTES
              </h2>

              {/* Note cards */}
              <div className="flex flex-col gap-4">
                {PANEL_NOTES.map((note, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: '#1e1e3f',
                      border: '3px solid #2a2a5a',
                      boxShadow: '4px 4px 0 #000',
                      padding: '14px 12px',
                    }}
                  >
                    <p
                      className="text-xs leading-7"
                      style={{ color: note.color, whiteSpace: 'pre-line' }}
                    >
                      {note.text}
                    </p>
                  </div>
                ))}

                {/* Empty note placeholder */}
                <div
                  style={{
                    border: '3px dashed #333',
                    padding: '14px 12px',
                    opacity: 0.5,
                  }}
                >
                  <p
                    className="text-xs"
                    style={{ color: '#666', letterSpacing: '1px' }}
                  >
                    + NEW NOTE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
