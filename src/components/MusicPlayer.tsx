import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio element with a royalty-free birthday song URL
    // You can replace this with your own audio file
    audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.log("Audio play failed:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-2">
      <Button
        onClick={togglePlay}
        variant="secondary"
        size="icon"
        className="glassmorphism shadow-lg hover:scale-110 transition-transform"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        <Music className={`w-5 h-5 ${isPlaying ? "animate-pulse" : ""}`} />
      </Button>
      
      {isPlaying && (
        <Button
          onClick={toggleMute}
          variant="secondary"
          size="icon"
          className="glassmorphism shadow-lg hover:scale-110 transition-transform"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </Button>
      )}
    </div>
  );
};
