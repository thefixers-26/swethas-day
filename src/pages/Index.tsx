import { useState, useEffect } from "react";
import { Countdown } from "@/components/Countdown";
import { Confetti } from "@/components/Confetti";
import { FloatingHearts } from "@/components/FloatingHearts";
import { PhotoSlideshow } from "@/components/PhotoSlideshow";
import { Candles } from "@/components/Candles";
import { Message } from "@/components/Message";
import { SurpriseEnding } from "@/components/SurpriseEnding";
import { CursorSparkles } from "@/components/CursorSparkles";
import { ClickRipple } from "@/components/ClickRipple";
import { MusicPlayer } from "@/components/MusicPlayer";

const Index = () => {
  const [showCountdown, setShowCountdown] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);

  const handleCountdownComplete = () => {
    setShowCountdown(false);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleCandlesComplete = () => {
    setShowMessage(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
    
    // Smooth scroll to message
    setTimeout(() => {
      const messageSection = document.querySelector("#message-section");
      messageSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 500);
  };

  // Trigger surprise section after message is visible
  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowSurprise(true);
      }, 8000); // Show surprise after 8 seconds of message being visible
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-background via-primary/20 to-background overflow-x-hidden">
      {/* Background Effects */}
      <FloatingHearts />
      
      {/* Interactive Effects */}
      {!showCountdown && (
        <>
          <CursorSparkles />
          <ClickRipple />
        </>
      )}
      
      {/* Music Player */}
      {!showCountdown && <MusicPlayer />}
      
      {/* Confetti */}
      {showConfetti && <Confetti />}
      
      {/* Countdown */}
      {showCountdown && <Countdown onComplete={handleCountdownComplete} />}
      
      {/* Main Content */}
      {!showCountdown && (
        <div className="relative z-10">
          {/* Photo Slideshow */}
          <PhotoSlideshow />
          
          {/* Candles Section */}
          <Candles onAllBlownOut={handleCandlesComplete} />
          
          {/* Message Section */}
          {showMessage && (
            <div id="message-section" className="scroll-mt-20">
              <Message />
            </div>
          )}
          
          {/* Surprise Ending */}
          {showSurprise && (
            <div id="surprise-section" className="scroll-mt-20">
              <SurpriseEnding />
            </div>
          )}
          
          {/* Footer */}
          <footer className="py-12 text-center space-y-4 relative z-10">
            <p className="text-muted-foreground text-sm">
              Made with love for Swethaa.shree 💕
            </p>
            <p className="text-champagne font-display text-lg">
              November 27th, 2024
            </p>
          </footer>
        </div>
      )}
    </div>
  );
};

export default Index;
