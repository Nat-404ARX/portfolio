import { useState, useEffect, useRef } from "react";
import { DIALOGUE, NAT_PHOTO } from "../data/hireDialogue.js";

const nodeMap = Object.fromEntries(DIALOGUE.map(n => [n.id, n]));

export default function HireChat() {
  const [isOpen,    setIsOpen]    = useState(false);
  const [started,   setStarted]   = useState(false);
  const [history,   setHistory]   = useState([]);
  const [currentId, setCurrentId] = useState("start");

  const scrollRef = useRef(null);

  const currentNode = nodeMap[currentId] ?? null;
  const isPhase2    = Boolean(currentNode?.choices?.length);
  const isEnd       = Boolean(currentNode && !currentNode.next && !isPhase2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleStart = () => {
    const first = nodeMap["start"];
    setHistory([first]);
    setCurrentId("start");
    setStarted(true);
  };

  const advance = (nextId) => {
    const node = nodeMap[nextId];
    if (!node) return;
    setHistory(h => [...h, node]);
    setCurrentId(nextId);
  };

  const handleRestart = () => {
    setHistory([]);
    setCurrentId("start");
    setStarted(false);
  };

  return (
    <>
      {/* ── Bouton flottant ── */}
      <button
        className="hire-chat-btn"
        onClick={() => setIsOpen(o => !o)}
        title="Discuter avec Tix"
        aria-label="Ouvrir le chat"
      >
        <span className="hire-chat-btn-letter">T</span>
      </button>

      {/* ── Sidebar ── */}
      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}>
          <div className="hire-chat-sidebar" onClick={e => e.stopPropagation()}>

            {/* En-tête */}
            <div className="hire-chat-head">
              <div className="hire-chat-head-avatar hire-chat-head-avatar--letter">
                <span>T</span>
              </div>
              <span className="hire-chat-head-title">Discuter avec Tix</span>
              <button className="hire-chat-close" onClick={() => setIsOpen(false)}>✕</button>
            </div>

            {/* Messages */}
            <div className="hire-chat-messages" ref={scrollRef}>
              {!started ? (
                <div className="hire-chat-intro">
                  <div className="hire-chat-intro-avatar">T</div>
                  <p>Tix veut te présenter Nathan de façon originale. Prêt à commencer ?</p>
                </div>
              ) : (
                history.map((node, i) => (
                  <div key={i} className={`hire-chat-msg hire-chat-msg--${node.speaker}`}>
                    {node.speaker === "tix" && (
                      <div className="hire-chat-avatar hire-chat-avatar--tix">T</div>
                    )}
                    <div className="hire-chat-bubble">{node.text}</div>
                    {node.speaker === "nat" && (
                      <img
                        src={NAT_PHOTO}
                        alt="Nathan"
                        className="hire-chat-avatar hire-chat-avatar--nat"
                        onError={e => { e.currentTarget.style.display = "none"; }}
                        draggable={false}
                      />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Contrôles */}
            <div className="hire-chat-controls">
              {!started ? (
                <button className="btn hire-chat-ctrl-btn" onClick={handleStart}>
                  Commencer ›
                </button>
              ) : isEnd ? (
                <button className="btn secondary hire-chat-ctrl-btn" onClick={handleRestart}>
                  Recommencer
                </button>
              ) : isPhase2 ? (
                <div className="hire-chat-choices">
                  {currentNode.choices.map((c, i) => (
                    <button
                      key={i}
                      className="btn secondary hire-chat-choice"
                      onClick={() => advance(c.next)}
                    >
                      {c.text}
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  className="btn hire-chat-ctrl-btn"
                  onClick={() => advance(currentNode.next)}
                  disabled={!currentNode?.next}
                >
                  Suivant ›
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
