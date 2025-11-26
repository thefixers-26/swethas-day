// Corrected PhotoSlideshow Component
// Includes all imports from 1.jpg to 25.jpg

import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  Heart,
} from "lucide-react";
import { Button } from "./ui/button";

// Import all assets
import photo1 from "@/assets/1.jpg";
import photo2 from "@/assets/2.jpg";
import photo4 from "@/assets/4.jpg";
import photo6 from "@/assets/6.jpg";
import photo7 from "@/assets/7.jpg";
import photo8 from "@/assets/8.jpg";
import photo9 from "@/assets/9.jpg";
import photo10 from "@/assets/10.jpg";
import photo11 from "@/assets/11.jpg";
import photo12 from "@/assets/12.jpg";
import photo13 from "@/assets/13.jpg";
import photo14 from "@/assets/14.jpg";
import photo15 from "@/assets/15.jpg";
import photo16 from "@/assets/16.jpg";
import photo17 from "@/assets/17.jpg";
import photo18 from "@/assets/18.jpg";
import photo19 from "@/assets/19.jpg";
import photo20 from "@/assets/20.jpg";
import photo21 from "@/assets/21.jpg";
import photo22 from "@/assets/22.jpg";
import photo23 from "@/assets/23.jpg";
import photo24 from "@/assets/24.jpg";
import photo25 from "@/assets/25.jpg";

// Array of all photos
const PHOTOS = [
  photo1,
  photo2,
  photo4,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
  photo12,
  photo13,
  photo14,
  photo15,
  photo16,
  photo17,
  photo18,
  photo19,
  photo20,
  photo21,
  photo22,
  photo23,
  photo24,
  photo25,
];

export const PhotoSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLiked, setIsLiked] = useState(new Array(PHOTOS.length).fill(false));
  const [direction, setDirection] = useState("forward");

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setDirection("forward");
      setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isAutoPlay, currentIndex]);

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? "forward" : "backward");
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const goToPrevious = () => {
    setDirection("backward");
    setCurrentIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setDirection("forward");
    setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    setIsAutoPlay(false);
  };

  const toggleAutoPlay = () => setIsAutoPlay(!isAutoPlay);
  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

  const toggleLike = () => {
    setIsLiked((prev) => {
      const newLikes = [...prev];
      newLikes[currentIndex] = !newLikes[currentIndex];
      return newLikes;
    });
  };

  return (
    <section
      className={`min-h-screen flex items-center justify-center py-20 px-4 relative z-10 ${
        isFullscreen ? "fixed inset-0 bg-background/95 backdrop-blur-xl z-50" : ""
      }`}
    >
      <div
        className={`w-full space-y-8 transition-all duration-500 ${
          isFullscreen ? "max-w-7xl" : "max-w-5xl"
        }`}
      >
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="font-display text-4xl md:text-7xl gradient-text">
            Beautiful Memories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            Every moment captured, every smile treasured
          </p>
        </div>

        <div className="relative glassmorphism rounded-3xl p-4 md:p-8 shadow-2xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-muted/20 to-background/20">
            <div
              className={`absolute inset-0 transition-transform duration-[8000ms] ease-out ${
                isAutoPlay ? "scale-110" : "scale-100"
              }`}
            >
              <img
                src={PHOTOS[currentIndex]}
                alt={`Photo ${currentIndex + 1}`}
                className={`w-full h-full object-cover transition-all duration-700 animate-fade-in`}
                key={currentIndex}
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all shadow-lg"
              onClick={goToPrevious}
            >
              <ChevronLeft className="w-7 h-7" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all shadow-lg"
              onClick={goToNext}
            >
              <ChevronRight className="w-7 h-7" />
            </Button>

            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all"
                onClick={toggleLike}
              >
                <Heart
                  className={`w-5 h-5 ${
                    isLiked[currentIndex]
                      ? "fill-rose-gold text-rose-gold"
                      : ""
                  }`}
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all"
                onClick={toggleAutoPlay}
              >
                {isAutoPlay ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all"
                onClick={toggleFullscreen}
              >
                <Maximize2 className="w-5 h-5" />
              </Button>
            </div>

            {isAutoPlay && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/20">
                <div
                  className="h-full bg-gradient-to-r from-rose-gold via-champagne to-hot-pink animate-pulse"
                  style={{ animation: "progressBar 4s linear infinite" }}
                />
              </div>
            )}
          </div>

          <div className="mt-8 overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 justify-center min-w-max px-4">
              {PHOTOS.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`relative group flex-shrink-0 transition-all duration-300 ${
                    index === currentIndex
                      ? "ring-4 ring-champagne scale-110"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden">
                    <img
                      src={photo}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {isLiked[index] && (
                    <Heart className="absolute -top-1 -right-1 w-5 h-5 fill-rose-gold text-rose-gold animate-pulse" />
                  )}

                  {index === currentIndex && (
                    <div className="absolute inset-0 bg-gradient-to-t from-champagne/30 to-transparent rounded-xl pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex md:hidden justify-center gap-2 mt-6 flex-wrap">
            {PHOTOS.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-champagne w-8" : "bg-muted w-2"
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
