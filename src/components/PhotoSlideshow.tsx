import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, Maximize2, Heart } from "lucide-react";
import { Button } from "./ui/button";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";
import photo5 from "@/assets/photo-5.jpg";

// Beautiful placeholder photos with captions - replace with your personal photos
const PHOTOS = [
  { src: photo1, caption: "Sunset Dreams" },
  { src: photo2, caption: "Celebration Time" },
  { src: photo3, caption: "Rose Garden" },
  { src: photo4, caption: "Starry Nights" },
  { src: photo5, caption: "Spring Blossoms" },
  { src: photo1, caption: "Golden Hour" },
  { src: photo2, caption: "Joy & Laughter" },
  { src: photo3, caption: "Romantic Moments" },
  { src: photo4, caption: "Cosmic Love" },
  { src: photo5, caption: "Nature's Beauty" },
  { src: photo1, caption: "Ocean Serenity" },
  { src: photo2, caption: "Festive Vibes" },
  { src: photo3, caption: "Candlelight" },
  { src: photo4, caption: "Galaxy Dreams" },
  { src: photo5, caption: "Cherry Blossoms" },
  { src: photo1, caption: "Peaceful Waters" },
  { src: photo2, caption: "Birthday Magic" },
  { src: photo3, caption: "Love & Light" },
  { src: photo4, caption: "Under the Stars" },
  { src: photo5, caption: "Spring Awakening" },
  { src: photo1, caption: "Horizon's Edge" },
  { src: photo2, caption: "Golden Memories" },
  { src: photo3, caption: "Rose Petals" },
  { src: photo4, caption: "Milky Way" },
  { src: photo5, caption: "Blossom Path" },
];

export const PhotoSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLiked, setIsLiked] = useState<boolean[]>(new Array(PHOTOS.length).fill(false));
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setDirection("forward");
      setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlay, currentIndex]);

  const goToSlide = (index: number) => {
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

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleLike = () => {
    setIsLiked((prev) => {
      const newLikes = [...prev];
      newLikes[currentIndex] = !newLikes[currentIndex];
      return newLikes;
    });
  };

  return (
    <section className={`min-h-screen flex items-center justify-center py-20 px-4 relative z-10 ${
      isFullscreen ? "fixed inset-0 bg-background/95 backdrop-blur-xl z-50" : ""
    }`}>
      <div className={`w-full space-y-8 transition-all duration-500 ${
        isFullscreen ? "max-w-7xl" : "max-w-5xl"
      }`}>
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="font-display text-4xl md:text-7xl gradient-text">
            Our Beautiful Memories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            Every moment captured, every smile treasured
          </p>
        </div>
        
        <div className="relative glassmorphism rounded-3xl p-4 md:p-8 shadow-2xl">
          {/* Photo Container with Ken Burns Effect */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-muted/20 to-background/20">
            <div
              className={`absolute inset-0 transition-transform duration-[8000ms] ease-out ${
                isAutoPlay ? "scale-110" : "scale-100"
              }`}
            >
              <img
                src={PHOTOS[currentIndex].src}
                alt={PHOTOS[currentIndex].caption}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  direction === "forward" ? "animate-fade-in" : "animate-fade-in"
                }`}
                key={currentIndex}
              />
            </div>
            
            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-background/20 pointer-events-none" />
            
            {/* Caption */}
            <div className="absolute bottom-6 left-6 right-6 glassmorphism rounded-2xl p-4 md:p-6 animate-fade-in" key={`caption-${currentIndex}`}>
              <h3 className="font-display text-2xl md:text-3xl gradient-text mb-2">
                {PHOTOS[currentIndex].caption}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Memory {currentIndex + 1} of {PHOTOS.length}
              </p>
            </div>
            
            {/* Navigation Arrows */}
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

            {/* Top Controls */}
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all"
                onClick={toggleLike}
              >
                <Heart className={`w-5 h-5 ${isLiked[currentIndex] ? "fill-rose-gold text-rose-gold" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="bg-background/30 backdrop-blur-md hover:bg-background/50 text-foreground hover:scale-110 transition-all"
                onClick={toggleAutoPlay}
              >
                {isAutoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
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

            {/* Auto-play Progress Bar */}
            {isAutoPlay && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/20">
                <div 
                  className="h-full bg-gradient-to-r from-rose-gold via-champagne to-hot-pink animate-pulse"
                  style={{
                    animation: "progressBar 4s linear infinite",
                  }}
                />
              </div>
            )}
          </div>

          {/* Thumbnail Navigation */}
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
                      src={photo.src}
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

          {/* Progress Dots (Mobile Alternative) */}
          <div className="flex md:hidden justify-center gap-2 mt-6 flex-wrap">
            {PHOTOS.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-champagne w-8"
                    : "bg-muted w-2"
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
