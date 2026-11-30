"use client";

import { useState, type CSSProperties } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export interface SlideData {
  id: number;
  src: string;
  alt: string;
  heading: string;
  paragraph: string;
  buttonText?: string;
  href?: string;
}

interface FullWidthThumbsSliderProps {
  slides?: SlideData[];
  onExplore?: (slide: SlideData) => void;
}

const DEFAULT_SLIDES: SlideData[] = [
  {
    id: 1,
    src: "./slide/city1.jpg",
    alt: "City 1 background",
    heading: "Metropolitan Horizons",
    paragraph:
      "Discover dense urban skylines, lively avenues, and modern architecture shaped by everyday movement.",
    buttonText: "Explore",
    href: "/cities/city-1",
  },
  {
    id: 2,
    src: "./slide/city2.jpg",
    alt: "City 2 background",
    heading: "Waterfront & Districts",
    paragraph:
      "Explore historic neighborhoods, bustling markets, and riverfront promenades across the city.",
    buttonText: "Explore",
    href: "/cities/city-2",
  },
  {
    id: 3,
    src: "./slide/city3.jpg",
    alt: "City 3 background",
    heading: "After Dark & Culture",
    paragraph:
      "Experience evening light trails, local dining, and vibrant public spaces after sunset.",
    buttonText: "Explore",
    href: "/cities/city-3",
  },
];

const swiperCssVars = {
  "--swiper-navigation-color": "#ffffff",
  "--swiper-pagination-color": "#ffffff",
} as CSSProperties;

export default function FullWidthThumbsSlider({
  slides = DEFAULT_SLIDES,
  onExplore,
}: FullWidthThumbsSliderProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null);

  const handleSlideAction = (slide: SlideData) => {
    if (onExplore) {
      onExplore(slide);
      return;
    }
    if (slide.href) {
      window.location.assign(slide.href);
    }
  };

  return (
    <section className="w-full bg-black text-white">
      {/* Main Full-Width Slider */}
      <div className="relative w-full">
        <Swiper
          style={swiperCssVars}
          loop={true}
          spaceBetween={12}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
          }}
          navigation={{
            prevEl: ".custom-swiper-prev",
            nextEl: ".custom-swiper-next",
          }}
          thumbs={{
            swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="h-[420px] w-full sm:h-[560px] lg:h-[700px]"
        >
          {slides.map((slide) => (
            <SwiperSlide
              key={slide.id}
              className="relative h-full w-full overflow-hidden bg-neutral-900"
            >
              {/* Slide Background Image */}
              <div
                role="img"
                aria-label={slide.alt}
                style={{ backgroundImage: `url("${slide.src}")` }}
                className="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat"
              />

              {/* Dark Overlay for Text Readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />

              {/* Vertically Centered Content */}
              <div className="relative z-10 flex h-full flex-col justify-center px-6 py-12 md:px-14">
                <div className="container mx-auto">
                  <div className="max-w-[500px]">
                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-8xl lg:text-10xl">
                      {slide.heading}
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-neutral-100 sm:text-lg lg:text-xl">
                      {slide.paragraph}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => handleSlideAction(slide)}
                        className="inline-flex items-center justify-center rounded-sm bg-dark-green px-6 py-3 text-sm font-semibold text-white shadow transition duration-200 hover:bg-dark-red active:scale-95 sm:text-base"
                      >
                        {slide.buttonText ?? "Explore"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Previous Button: bottom-left below md, middle-left from md+ */}
        <button
          type="button"
          aria-label="Previous slide"
          className="custom-swiper-prev absolute bottom-3 left-0 z-20 flex h-11 w-12 items-center justify-center rounded-r-sm bg-dark-red text-white shadow-md transition duration-200 hover:bg-dark-green active:scale-95 md:top-1/2 md:bottom-auto md:h-16 md:w-12 md:-translate-y-1/2 lg:h-20 lg:w-14"
        >
          <svg
            className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 12H5m0 0l6-6m-6 6l6 6"
            />
          </svg>
        </button>

        {/* Next Button: bottom-right below md, middle-right from md+ */}
        <button
          type="button"
          aria-label="Next slide"
          className="custom-swiper-next absolute right-0 bottom-3 z-20 flex h-11 w-12 items-center justify-center rounded-l-sm bg-dark-red text-white shadow-md transition duration-200 hover:bg-dark-green active:scale-95 md:top-1/2 md:bottom-auto md:h-16 md:w-12 md:-translate-y-1/2 lg:h-20 lg:w-14"
        >
          <svg
            className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14m0 0l-6-6m6 6l-6 6"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}