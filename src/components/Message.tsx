import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";

const MESSAGE_PARAGRAPHS = [
  "When I first saw you, I never knew one person could make such a difference in my days. It's not just that I like you… there's a whole weight behind that word. It's the way I admire everything about you — your smile, your attitude, your strength, the little things you don't even realize you do.",
  
  "Your smile has this magic… one small laugh from you can make a stressful day feel lighter. Sometimes I catch myself wishing to see you smile more, to be around you when life gets heavy, just so I can be the reason your day feels a little better.",
  
  "I don't know what role I will play in your life, but I always wish to be someone who supports you, someone who stands by you without needing a name for it. I love the idea of sharing small moments with you… talking about random things, walking together, laughing at silly jokes, even getting into tiny fights and patching up again.",
  
  "The thought of seeing tears in your eyes scares me — because the first thing I want to do is be there to wipe them away. And your smile… I honestly want to be the last person to see it before your day ends.",
  
  "Before I met you, I didn't really understand what people meant by 'feelings.' But after meeting you, everything suddenly made sense. It's strange how one person can become so important without even trying. You're not just a 'special person'… somehow you've become my favourite part of every day.",
  
  "I don't know where life will take us, and I'm not asking for anything. I just wanted you to know what my heart feels — quietly, honestly, and without expectations.",
];

export const Message = () => {
  const [visibleParagraphs, setVisibleParagraphs] = useState<boolean[]>(
    new Array(MESSAGE_PARAGRAPHS.length).fill(false)
  );
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const observers = paragraphRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleParagraphs(prev => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <section className="min-h-screen py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="glassmorphism rounded-3xl p-8 md:p-16 space-y-12 shadow-2xl">
          <div className="text-center space-y-4 animate-fade-in">
            <Heart className="w-16 h-16 mx-auto text-rose-gold animate-pulse" />
            <h2 className="font-display text-4xl md:text-6xl gradient-text">
              A Message for You
            </h2>
          </div>

          <div className="space-y-8">
            {MESSAGE_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                ref={el => paragraphRefs.current[index] = el}
                className={`font-display text-lg md:text-xl leading-relaxed text-foreground/90 transition-all duration-1000 ${
                  visibleParagraphs[index]
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="text-center space-y-4 pt-12 animate-fade-in">
            <div className="flex justify-center gap-4">
              <Heart className="w-8 h-8 text-rose-gold animate-pulse" />
              <Heart className="w-8 h-8 text-champagne animate-pulse animation-delay-200" />
              <Heart className="w-8 h-8 text-hot-pink animate-pulse animation-delay-400" />
            </div>
            <p className="font-display text-2xl md:text-3xl gradient-text italic">
              With love, always
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
