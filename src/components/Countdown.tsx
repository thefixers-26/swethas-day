import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface CountdownProps {
  onComplete: () => void;
}

export const Countdown = ({ onComplete }: CountdownProps) => {
  const [count, setCount] = useState(3);
  const [showBirthday, setShowBirthday] = useState(false);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else if (count === 0) {
      setTimeout(() => {
        setShowBirthday(true);
        setTimeout(onComplete, 2000);
      }, 500);
    }
  }, [count, onComplete]);

  if (showBirthday) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-gradient-to-br from-background via-primary/20 to-background">
        <div className="text-center space-y-8 px-4 animate-fade-in-scale">
          <Sparkles className="w-20 h-20 mx-auto text-champagne animate-pulse" />
          <h1 className="font-display text-5xl md:text-8xl font-bold gradient-text animate-glow">
            HAPPY BIRTHDAY
          </h1>
          <h2 className="font-display text-4xl md:text-6xl text-secondary animate-fade-in animation-delay-400">
            Swethaa.shree
          </h2>
          <div className="flex justify-center gap-4 mt-8">
            <Sparkles className="w-8 h-8 text-rose-gold animate-pulse animation-delay-200" />
            <Sparkles className="w-8 h-8 text-champagne animate-pulse animation-delay-400" />
            <Sparkles className="w-8 h-8 text-hot-pink animate-pulse animation-delay-600" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-background">
      {count > 0 && (
        <div className="text-9xl md:text-[200px] font-bold gradient-text animate-bounce-in" key={count}>
          {count}
        </div>
      )}
    </div>
  );
};
