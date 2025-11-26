import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";
import photo5 from "@/assets/photo-5.jpg";

// Beautiful placeholder photos - replace with your personal photos
const PHOTOS = [
  photo1, photo2, photo3, photo4, photo5,
  photo1, photo2, photo3, photo4, photo5, // Repeated to make 25
  photo1, photo2, photo3, photo4, photo5,
  photo1, photo2, photo3, photo4, photo5,
  photo1, photo2, photo3, photo4, photo5,
];

export const PhotoSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    setIsAutoPlay(false);
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative z-10">
      <div className="max-w-4xl w-full space-y-8">
        <h2 className="font-display text-4xl md:text-6xl text-center gradient-text mb-12">
          Beautiful Moments
        </h2>
        
        <div className="relative glassmorphism rounded-3xl p-4 md:p-8 shadow-2xl">
          {/* Photo Container */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <img
              src={PHOTOS[currentIndex]}
              alt={`Memory ${currentIndex + 1}`}
              className="w-full h-full object-cover transition-opacity duration-700 animate-fade-in"
              key={currentIndex}
            />
            
            {/* Navigation Arrows */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-md hover:bg-background/40 text-foreground"
              onClick={goToPrevious}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-md hover:bg-background/40 text-foreground"
              onClick={goToNext}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Photo Counter */}
          <div className="text-center mt-6">
            <span className="text-lg font-semibold text-champagne">
              Photo {currentIndex + 1} / {PHOTOS.length}
            </span>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6 flex-wrap">
            {PHOTOS.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-champagne w-8"
                    : "bg-muted hover:bg-muted-foreground"
                }`}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
