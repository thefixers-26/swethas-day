import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";
import song from "@/assets/song.mp3"; 

export const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(song);
    audio.loop = true;
    audio.volume = 1;
    audioRef.current = audio;

    // Try autoplay
    const tryAutoplay = () => {
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // If blocked, play after first user click
            const handleClick = () => {
              audio.play().then(() => {
                setIsPlaying(true);
              });
              document.removeEventListener("click", handleClick);
            };

            document.addEventListener("click", handleClick, { once: true });
          });
      }
    };

    tryAutoplay();

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-2">
      {/* Play / Pause */}
      <Button
        onClick={togglePlay}
        variant="secondary"
        size="icon"
        className="glassmorphism shadow-lg hover:scale-110 transition-transform"
      >
        <Music className={`w-5 h-5 ${isPlaying ? "animate-pulse" : ""}`} />
      </Button>

      {/* Mute / Unmute */}
      {isPlaying && (
        <Button
          onClick={toggleMute}
          variant="secondary"
          size="icon"
          className="glassmorphism shadow-lg hover:scale-110 transition-transform"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </Button>
      )}
    </div>
  );
};
