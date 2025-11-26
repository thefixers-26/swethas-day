import { useEffect, useState } from "react";
import { Gift, Heart, Sparkles, Star, Cake } from "lucide-react";

const WISHES = [
  { icon: Heart, text: "May all your dreams come true", color: "text-rose-gold" },
  { icon: Star, text: "May you always find reasons to smile", color: "text-champagne" },
  { icon: Sparkles, text: "May your days be filled with magic", color: "text-hot-pink" },
  { icon: Gift, text: "May life give you endless surprises", color: "text-secondary" },
  { icon: Cake, text: "May this year be your best one yet", color: "text-primary" },
];

export const SurpriseEnding = () => {
  const [visibleWishes, setVisibleWishes] = useState<boolean[]>(new Array(WISHES.length).fill(false));
  const [showFinalMessage, setShowFinalMessage] = useState(false);

  useEffect(() => {
    // Stagger wish animations
    WISHES.forEach((_, index) => {
      setTimeout(() => {
        setVisibleWishes((prev) => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, index * 800);
    });

    // Show final message after all wishes
    setTimeout(() => {
      setShowFinalMessage(true);
    }, WISHES.length * 800 + 1000);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative z-10">
      <div className="max-w-5xl w-full text-center space-y-16">
        {/* Surprise Title */}
        <div className="space-y-4 animate-fade-in-scale">
          <Gift className="w-20 h-20 mx-auto text-champagne animate-bounce" />
          <h2 className="font-display text-5xl md:text-7xl gradient-text">
            One More Thing...
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Special birthday wishes just for you
          </p>
        </div>

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {WISHES.map((wish, index) => {
            const Icon = wish.icon;
            return (
              <div
                key={index}
                className={`glassmorphism rounded-3xl p-8 transition-all duration-1000 ${
                  visibleWishes[index]
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                <Icon className={`w-12 h-12 mx-auto mb-4 ${wish.color} animate-float`} />
                <p className="font-display text-xl md:text-2xl text-foreground">
                  {wish.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Final Message */}
        {showFinalMessage && (
          <div className="space-y-8 animate-fade-in-scale">
            <div className="glassmorphism rounded-3xl p-12 md:p-16 shadow-2xl">
              <div className="flex justify-center gap-4 mb-8">
                <Sparkles className="w-10 h-10 text-champagne animate-pulse" />
                <Heart className="w-10 h-10 text-rose-gold animate-pulse animation-delay-200" />
                <Star className="w-10 h-10 text-hot-pink animate-pulse animation-delay-400" />
              </div>
              
              <h3 className="font-display text-3xl md:text-5xl gradient-text mb-6">
                Happy Birthday, Swethaa.shree!
              </h3>
              
              <p className="font-display text-xl md:text-2xl text-foreground/90 leading-relaxed mb-8 italic">
                "Today marks the beginning of another beautiful chapter in your life. 
                May this year bring you closer to all your dreams, fill your heart with joy, 
                and surround you with people who love you deeply."
              </p>
              
              <div className="inline-block glassmorphism rounded-2xl px-8 py-4">
                <p className="text-2xl md:text-3xl font-display gradient-text">
                  🎂 November 27, 2024 🎂
                </p>
              </div>
            </div>

            {/* Floating celebration elements */}
            <div className="flex justify-center gap-6 flex-wrap">
              {["🎉", "🎊", "🎈", "🎁", "✨", "💝", "🌟", "💫"].map((emoji, i) => (
                <span
                  key={i}
                  className="text-4xl md:text-5xl animate-bounce"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {emoji}
                </span>
              ))}
            </div>

            {/* Signature */}
            <div className="space-y-4 pt-8">
              <div className="flex justify-center gap-4">
                <Heart className="w-8 h-8 text-rose-gold animate-pulse" />
                <Heart className="w-8 h-8 text-champagne animate-pulse animation-delay-200" />
                <Heart className="w-8 h-8 text-hot-pink animate-pulse animation-delay-400" />
              </div>
              <p className="font-display text-2xl md:text-3xl gradient-text italic">
                With all my love ❤️
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
