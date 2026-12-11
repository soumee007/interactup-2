"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Moon, Send, Sparkles, Volume2, X } from "lucide-react";
import { NexMascotModel, type NexEmotion } from "@/components/nexus-world";

const emotionLabels: Record<NexEmotion, string> = {
  idle: "Ready to help",
  happy: "Happy",
  thinking: "Thinking",
  scanning: "Exploring",
  speaking: "Speaking",
  celebrating: "Celebrating",
  surprised: "Surprised",
  waving: "Waving hello",
  sleeping: "Recharging",
};

type NexCompanionProps = {
  emotion: NexEmotion;
  message: string;
  onAsk: (question: string) => void;
  onOpen: () => void;
  onSpeak: () => void;
  onToggleRest: () => void;
};

export default function NexCompanion({
  emotion,
  message,
  onAsk,
  onOpen,
  onSpeak,
  onToggleRest,
}: NexCompanionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const reduceMotion = useReducedMotion() ?? false;

  function openCompanion() {
    setIsOpen(true);
    onOpen();
  }

  function submitQuestion(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = question.trim();
    if (!prompt) return;
    onAsk(prompt);
    setQuestion("");
  }

  return (
    <aside className="nex-companion" aria-label="NEX AI companion">
      {isOpen && (
        <section className="nex-companion-panel" role="dialog" aria-label="Chat with NEX">
          <header className="nex-companion-header">
            <div className="nex-companion-brand">
              <span className="nex-companion-mark"><Sparkles size={15} /></span>
              <span><strong>NEX</strong><small>Your NEXUS companion</small></span>
            </div>
            <div className="nex-companion-actions">
              <button type="button" onClick={onToggleRest} aria-label={emotion === "sleeping" ? "Wake NEX" : "Let NEX rest"} title={emotion === "sleeping" ? "Wake NEX" : "Let NEX rest"}>
                <Moon size={15} />
              </button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close NEX companion">
                <X size={17} />
              </button>
            </div>
          </header>

          <div className="nex-companion-hero">
            <div className={`nex-companion-mascot emotion-${emotion}`} aria-hidden="true">
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0.18, 3.2], fov: 34 }}
                gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
              >
                <ambientLight intensity={1.7} />
                <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff4dd" />
                <pointLight position={[-2, 1, 2]} intensity={9} color="#46e6ff" />
                <pointLight position={[2, -1, 1]} intensity={6} color="#c17dff" />
                <NexMascotModel emotion={emotion} reduceMotion={reduceMotion} />
              </Canvas>
            </div>
            <div className="nex-companion-greeting">
              <div className="nex-companion-state"><i /> {emotionLabels[emotion]}</div>
              <h2>{emotion === "sleeping" ? "Taking a little break." : "Hey there! 👋"}</h2>
              <p aria-live="polite">{message}</p>
            </div>
          </div>

          <div className="nex-companion-prompts" aria-label="Suggested questions">
            <button type="button" onClick={() => onAsk("Find opportunities for me")}>Find opportunities</button>
            <button type="button" onClick={() => onAsk("Help me build a startup")}>Build a startup</button>
            <button type="button" onClick={() => onAsk("Help me improve my skills")}>Grow my skills</button>
            <button type="button" onClick={() => onAsk("Show me something surprising")}>Surprise me</button>
          </div>

          <form className="nex-companion-form" onSubmit={submitQuestion}>
            <label className="sr-only" htmlFor="nex-companion-question">Ask NEX a question</label>
            <input
              id="nex-companion-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask NEX anything..."
              disabled={emotion === "sleeping"}
            />
            <button type="submit" aria-label="Send question to NEX" disabled={!question.trim() || emotion === "sleeping"}>
              <Send size={15} />
            </button>
          </form>

          <footer className="nex-companion-footer">
            <span>Concept demo · no live AI or opportunity search</span>
            <button type="button" onClick={onSpeak} aria-label="Read NEX's message aloud" title="Read message aloud">
              <Volume2 size={16} />
            </button>
          </footer>
        </section>
      )}

      {!isOpen && (
        <button className="nex-companion-launcher" type="button" onClick={openCompanion} aria-label="Open NEX AI companion">
          <span className={`nex-launcher-mascot emotion-${emotion}`} aria-hidden="true">
            <Canvas
              dpr={[1, 1.3]}
              camera={{ position: [0, 0.18, 3.2], fov: 34 }}
              gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            >
              <ambientLight intensity={1.7} />
              <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff4dd" />
              <pointLight position={[-2, 1, 2]} intensity={9} color="#46e6ff" />
              <NexMascotModel emotion={emotion} reduceMotion={reduceMotion} />
            </Canvas>
          </span>
          <span className="nex-launcher-copy"><strong>Meet NEX</strong><small>Your AI companion</small></span>
          <MessageCircle className="nex-launcher-icon" size={17} />
        </button>
      )}
    </aside>
  );
}
