import { useState } from "react";
import { Flame, Sparkles } from "lucide-react";

interface CandlesProps {
  onAllBlownOut: () => void;
}

export const Candles = ({ onAllBlownOut }: CandlesProps) => {
  const [blownCandles, setBlownCandles] = useState<boolean[]>([false, false, false, false, false]);
  const [showSuccess, setShowSuccess] = useState(false);

  const blowCandle = (index: number) => {
    if (blownCandles[index]) return;
    
    const newBlownCandles = [...blownCandles];
    newBlownCandles[index] = true;
    setBlownCandles(newBlownCandles);

    if (newBlownCandles.every(blown => blown)) {
      setShowSuccess(true);
      setTimeout(() => {
        onAllBlownOut();
      }, 2000);
    }
  };

  const remainingCandles = blownCandles.filter(b => !b).length;

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative z-10">
      <div className="max-w-4xl w-full text-center space-y-12">
        <div className="space-y-4 animate-fade-in">
          <h2 className="font-display text-4xl md:text-6xl gradient-text">
            Make a Wish
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Click each candle to blow it out
          </p>
        </div>

        {/* Progress */}
        <div className="glassmorphism rounded-2xl p-6 inline-block">
          <p className="text-lg text-champagne font-semibold">
            {remainingCandles > 0 
              ? `${remainingCandles} candle${remainingCandles > 1 ? 's' : ''} remaining`
              : "All candles blown out! 🎉"
            }
          </p>
        </div>

        {/* Candles */}
        <div className="flex justify-center gap-6 md:gap-12 flex-wrap">
          {blownCandles.map((isBlown, index) => (
            <button
              key={index}
              onClick={() => blowCandle(index)}
              disabled={isBlown}
              className="group relative transition-transform hover:scale-110 disabled:hover:scale-100"
            >
              {/* Candle stick */}
              <div className="w-8 h-32 bg-gradient-to-b from-rose-gold to-secondary rounded-t-lg mx-auto relative">
                {/* Flame or smoke */}
                {!isBlown ? (
                  <Flame 
                    className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 text-champagne animate-pulse cursor-pointer" 
                  />
                ) : (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                    <div className="w-4 h-8 bg-gradient-to-t from-muted to-transparent rounded-full opacity-50 animate-fade-in" />
                  </div>
                )}
              </div>
              {/* Candle number */}
              <div className="mt-2 text-sm text-muted-foreground">
                {index + 1}
              </div>
            </button>
          ))}
        </div>

        {/* Success Animation */}
        {showSuccess && (
          <div className="animate-fade-in-scale space-y-4">
            <div className="flex justify-center gap-4">
              <Sparkles className="w-12 h-12 text-champagne animate-pulse" />
              <Sparkles className="w-12 h-12 text-rose-gold animate-pulse animation-delay-200" />
              <Sparkles className="w-12 h-12 text-hot-pink animate-pulse animation-delay-400" />
            </div>
            <p className="text-2xl font-display text-secondary">
              Your wish has been made! ✨
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
