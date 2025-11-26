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

  // ⭐ Smooth autoplay
  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PHOTOS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isAutoPlay]);

  // ⭐ Navigation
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
      className={`min-h-screen flex items-center justify-center py-20 relative ${
        isFullscreen ? "fixed inset-0 z-50 bg-black/90 backdrop-blur-xl" : ""
      }`}
    >
      <div
        className={`w-full space-y-10 transition-all duration-700 ${
          isFullscreen ? "max-w-7xl scale-[1.05]" : "max-w-5xl"
        }`}
      >
        {/* Title */}
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="font-display text-4xl md:text-7xl gradient-text drop-shadow-md">
            Beautiful Memories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            A journey through captured emotions
          </p>
        </div>

        {/* Main Slideshow */}
        <div className="relative glassmorphism rounded-3xl p-6 md:p-10 shadow-2xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">

            {/* ⭐ Parallax background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

            {/* ⭐ Image container with smooth fade & zoom */}
            <img
              src={PHOTOS[currentIndex]}
              key={currentIndex}
              className="w-full h-full object-cover animate-image-fade rounded-3xl shadow-lg"
            />

            {/* Left arrow */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full p-3 shadow-xl hover:scale-125 transition-all"
              onClick={goToPrevious}
            >
              <ChevronLeft className="w-7 h-7" />
            </Button>

            {/* Right arrow */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full p-3 shadow-xl hover:scale-125 transition-all"
              onClick={goToNext}
            >
              <ChevronRight className="w-7 h-7" />
            </Button>

            {/* Buttons top right */}
            <div className="absolute top-4 right-4 flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="bg-white/30 hover:bg-white/50 backdrop-blur-md text-white shadow-lg rounded-full"
                onClick={toggleLike}
              >
                <Heart
                  className={`w-6 h-6 ${
                    isLiked[currentIndex] ? "fill-red-500 text-red-500 scale-125" : ""
                  } transition-all`}
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="bg-white/30 hover:bg-white/50 backdrop-blur-md text-white shadow-lg rounded-full"
                onClick={toggleAutoPlay}
              >
                {isAutoPlay ? <Pause /> : <Play />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="bg-white/30 hover:bg-white/50 backdrop-blur-md text-white shadow-lg rounded-full"
                onClick={toggleFullscreen}
              >
                <Maximize2 />
              </Button>
            </div>

            {/* Progress bar */}
            {isAutoPlay && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 overflow-hidden rounded-full">
                <div className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-yellow-300 animate-progress" />
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="mt-8 px-4 overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 justify-center min-w-max">
              {PHOTOS.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`relative transition-all duration-300 ${
                    index === currentIndex
                      ? "ring-4 ring-rose-300 scale-110 shadow-xl"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-2xl shadow-md hover:scale-110 transition-transform"
                  />

                  {isLiked[index] && (
                    <Heart className="absolute -top-1 -right-1 w-5 h-5 fill-red-500 text-red-500 animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
