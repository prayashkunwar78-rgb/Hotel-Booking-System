import { useState, useRef } from "react";

export default function HotelGallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Your slider reference
  const sliderRef = useRef(null);

  const images = [
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
    "/banner.jpg",
  ];

  const totalImages = images.length;
  const remainingImages = totalImages - 5;

  // Your clean scroll function using direct multiplier logic
  const scroll = (dir) => {
    if (!sliderRef.current) return;
    // Width of one thumbnail (56px) + gap spacing (12px) = 68px
    sliderRef.current.scrollBy({ left: dir * 68, behavior: "smooth" });
  };

  const openGallery = (index) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  return (
    <div className="mx-12 my-8">
      {/* 1. Grid Display System */}
      <div className="grid grid-cols-1 lg:grid-cols-4 grid-rows-2 gap-5 h-112">
        <div
          onClick={() => openGallery(0)}
          className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group cursor-pointer"
        >
          <img
            src={images[0]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        <div
          onClick={() => openGallery(1)}
          className="relative overflow-hidden rounded-2xl group cursor-pointer"
        >
          <img
            src={images[1]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        <div
          onClick={() => openGallery(2)}
          className="relative overflow-hidden rounded-2xl group cursor-pointer"
        >
          <img
            src={images[2]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        <div
          onClick={() => openGallery(3)}
          className="relative overflow-hidden rounded-2xl group cursor-pointer"
        >
          <img
            src={images[3]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        <div
          onClick={() => openGallery(4)}
          className="relative overflow-hidden rounded-2xl group cursor-pointer"
        >
          <img
            src={images[4]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          {remainingImages > 0 && (
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white backdrop-blur-[2px]">
              <span className="text-2xl font-bold">+{remainingImages}</span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-200">
                Photos
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Full-Screen Modal Lightbox Backdrop Container */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95 justify-between p-6 select-none">
          {/* Modal Header Track Controls */}
          <div className="flex justify-between items-center text-white font-sans">
            <span className="text-sm font-medium tracking-wide">
              {activeIndex + 1} / {totalImages}
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-3xl font-light hover:text-slate-300 transition-colors cursor-pointer p-2"
            >
              &times;
            </button>
          </div>

          {/* Main Display Image Frame + Lateral Stepper Button Overlays */}
          <div className="relative flex justify-center items-center max-w-5xl mx-auto w-full h-[70vh]">
            {/* Previous Image Trigger Button Arrow (-1 Multiplier Passed) */}
            <button
              onClick={() => {
                setActiveIndex((prev) =>
                  prev === 0 ? totalImages - 1 : prev - 1,
                );
                scroll(-1);
              }}
              className="absolute left-0 z-10 text-white bg-white/10 hover:bg-white/20 p-4 rounded-full text-xl transition-all cursor-pointer"
            >
              ❮
            </button>

            <img
              src={images[activeIndex]}
              alt="Active slide"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />

            {/* Next Image Trigger Button Arrow (1 Multiplier Passed) */}
            <button
              onClick={() => {
                setActiveIndex((prev) =>
                  prev === totalImages - 1 ? 0 : prev + 1,
                );
                scroll(1);
              }}
              className="absolute right-0 z-10 text-white bg-white/10 hover:bg-white/20 p-4 rounded-full text-xl transition-all cursor-pointer"
            >
              ❯
            </button>
          </div>

          {/* 3. Bottom Thumbnail Strip Ring Row */}
          <div
            ref={sliderRef}
            className="hidden sm:flex justify-start gap-3 overflow-x-auto max-w-xl mx-auto py-2 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveIndex(i)}
                className={`w-14 h-14 shrink-0 rounded-lg object-cover cursor-pointer transition-all duration-200 
                  ${activeIndex === i ? "border-2 border-white scale-105 opacity-100" : "opacity-40 hover:opacity-80"}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
