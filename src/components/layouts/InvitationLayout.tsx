"use client";

import { useCallback, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";
import LeftPanel from "@/components/panels/LeftPanel";
import RightPanel from "@/components/panels/RightPanel";
import Home from "@/components/sections/Home";
import GateIntro from "@/components/sections/GateIntro";

interface InvitationLayoutProps {
  children: ReactNode;
}

export default function InvitationLayout({ children }: InvitationLayoutProps) {
  const rightPanelRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isOpened, setIsOpened] = useState(false);
  const [gateFinished, setGateFinished] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleGateComplete = useCallback(() => {
    setGateFinished(true);
  }, []);

  const handleStartMusic = () => {
    const audio = audioRef.current;

    if (audio) {
      audio.currentTime = 3;
      audio.muted = isMuted;

      audio.play().catch((error) => {
        console.error("Musik gagal diputar:", error);
      });
    }
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    const newMutedState = !isMuted;

    audio.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);

    if (rightPanelRef.current) {
      rightPanelRef.current.scrollTop = 0;
    }
  };

  return (
    <main className="flex h-dvh min-h-0 w-full overflow-hidden bg-[#080706]">
      {/* Background Music */}
      <audio ref={audioRef} src="/music/tigang_sasih.mp3" loop preload="auto" />

      <LeftPanel rightPanelRef={rightPanelRef} isOpened={isOpened} />

      <RightPanel rightPanelRef={rightPanelRef} isOpened={isOpened}>
        <div className="relative min-h-full">
          {/* Halaman Undangan */}
          <div className="relative z-0">{children}</div>

          {/* Home sebagai lapisan pembuka */}
          {!isOpened && (
            <div className="absolute inset-0 z-10">
              <Home
                onOpenInvitation={handleOpenInvitation}
                onStartMusic={handleStartMusic}
              />
            </div>
          )}
        </div>
      </RightPanel>

      {/* Music Control */}
      {isOpened && (
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={isMuted ? "Aktifkan musik" : "Matikan musik"}
          title={isMuted ? "Aktifkan musik" : "Matikan musik"}
          className="fixed bottom-6 right-6 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#241812] text-white shadow-lg transition-all duration-300 hover:bg-[#38261D] active:scale-95"
        >
          {isMuted ? (
            <VolumeX size={20} strokeWidth={1.7} />
          ) : (
            <Volume2 size={20} strokeWidth={1.7} />
          )}
        </button>
      )}

      {!gateFinished && <GateIntro onComplete={handleGateComplete} />}
    </main>
  );
}
