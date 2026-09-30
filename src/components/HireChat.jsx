import { useState, useEffect, useRef } from "react";
import {
  NAT_PHOTO,
  PHASE1,
  PHASE2_PARCOURS,
  PHASE2_EXPERIENCE,
  OUTRO,
} from "../data/hireDialogue.js";

const randomDelay = () => Math.floor(Math.random() * 1200) + 600;

export default function HireChat() {
  const [isOpen,    setIsOpen]    = useState(false);
  const [history,   setHistory]   = useState([]);
  const [phase,     setPhase]     = useState("idle");
  const [stepIndex, setStepIndex] = useState(0);
  const [isTyping,  setIsTyping]  = useState(false);

  const scrollRef = useRef(null);
  const timerRef  = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isTyping]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const appendMsg = (speaker, text) =>
    setHistory(h => [...h, { speaker, text }]);

  const natReply = (text, callback) => {
    setIsTyping(true);
    timerRef.current = setTimeout(() => {
      setIsTyping(false);
      appendMsg("nat", text);
      if (callback) setTimeout(callback, 80);
    }, randomDelay());
  };

  const handleStart = () => {
    const step = PHASE1[0];
    appendMsg("recruiter", step.question);
    natReply(step.answer, () => {
      setStepIndex(1);
      setPhase("p1");
    });
  };

  const handleNext = () => {
    const step = PHASE1[stepIndex];
    appendMsg("recruiter", step.question);
    const nextIdx = stepIndex + 1;
    natReply(step.answer, () => {
      if (nextIdx < PHASE1.length) {
        setStepIndex(nextIdx);
        setPhase("p1");
      } else {
        appendMsg("recruiter", PHASE2_PARCOURS.intro);
        setPhase("choice1");
      }
    });
  };

  const handleChoice1 = (choice) => {
    natReply(choice.answer, () => {
      appendMsg("recruiter", PHASE2_EXPERIENCE.intro);
      setPhase("choice2");
    });
  };

  const handleChoice2 = (choice) => {
    natReply(choice.answer, () => {
      appendMsg("recruiter", OUTRO.recruiter);
      natReply(OUTRO.nat, () => {
        setPhase("end");
      });
    });
  };

  const handleRestart = () => {
    clearTimeout(timerRef.current);
    setHistory([]);
    setPhase("idle");
    setStepIndex(0);
    setIsTyping(false);
  };

  const renderControls = () => {
    if (isTyping) return null;

    switch (phase) {
      case "idle":
        return (
          <button className="btn hire-chat-ctrl-btn" onClick={handleStart}>
            Commencer l'entretien ›
          </button>
        );
      case "p1":
        return (
          <button className="btn hire-chat-ctrl-btn" onClick={handleNext}>
            Suivant ›
          </button>
        );
      case "choice1":
        return (
          <div className="hire-chat-choices">
            {PHASE2_PARCOURS.choices.map((c, i) => (
              <button
                key={i}
                className="btn secondary hire-chat-choice"
                onClick={() => handleChoice1(c)}
              >
                {c.label}
              </button>
            ))}
          </div>
        );
      case "choice2":
        return (
          <div className="hire-chat-choices">
            {PHASE2_EXPERIENCE.choices.map((c, i) => (
              <button
                key={i}
                className="btn secondary hire-chat-choice"
                onClick={() => handleChoice2(c)}
              >
                {c.label}
              </button>
            ))}
          </div>
        );
      case "end":
        return (
          <button className="btn secondary hire-chat-ctrl-btn" onClick={handleRestart}>
            Recommencer
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* ── Bouton flottant ── */}
      {/*
      <button
        className="hire-chat-btn"
        onClick={() => setIsOpen(o => !o)}
        title="Entretien avec Nathan"
        aria-label="Ouvrir le chat"
      >
        <span className="hire-chat-btn-letter">N</span>
      </button>
      */}

      {/* ── Sidebar ── */}
      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}>
          <div className="hire-chat-sidebar" onClick={e => e.stopPropagation()}>

            {/* En-tête */}
            <div className="hire-chat-head">
              <img
                src={NAT_PHOTO}
                alt="Nathan"
                className="hire-chat-head-avatar hire-chat-head-avatar--photo"
                onError={e => { e.currentTarget.style.display = "none"; }}
                draggable={false}
              />
              <span className="hire-chat-head-title">Entretien avec Nathan</span>
              <button className="hire-chat-close" onClick={() => setIsOpen(false)}>✕</button>
            </div>

            {/* Messages */}
            <div className="hire-chat-messages" ref={scrollRef}>
              {history.length === 0 ? (
                <div className="hire-chat-intro">
                  <div className="hire-chat-intro-avatar">N</div>
                  <p>Prêt à démarrer l'entretien ?</p>
                </div>
              ) : (
                <>
                  {history.map((msg, i) => (
                    <div key={i} className={`hire-chat-msg hire-chat-msg--${msg.speaker}`}>
                      {msg.speaker === "recruiter" && (
                        <div className="hire-chat-avatar hire-chat-avatar--recruiter">?</div>
                      )}
                      <div className="hire-chat-bubble">{msg.text}</div>
                      {msg.speaker === "nat" && (
                        <img
                          src={NAT_PHOTO}
                          alt="Nathan"
                          className="hire-chat-avatar hire-chat-avatar--nat"
                          onError={e => { e.currentTarget.style.display = "none"; }}
                          draggable={false}
                        />
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="hire-chat-msg hire-chat-msg--nat">
                      <div className="hire-chat-bubble hire-chat-typing-bubble">
                        <span className="hire-chat-dot" />
                        <span className="hire-chat-dot" />
                        <span className="hire-chat-dot" />
                      </div>
                      <img
                        src={NAT_PHOTO}
                        alt="Nathan"
                        className="hire-chat-avatar hire-chat-avatar--nat"
                        onError={e => { e.currentTarget.style.display = "none"; }}
                        draggable={false}
                      />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Contrôles */}
            <div className="hire-chat-controls">
              {renderControls()}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
