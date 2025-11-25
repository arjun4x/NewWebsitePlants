'use client';

import React, { useRef , useEffect} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {SwiperCarouselProps} from '../../Types/Common.types';
import {
  Autoplay,
  Pagination,
  EffectCoverflow,
  // EffectCube,
  // EffectCards,
  // EffectFlip,
    Navigation
} from 'swiper/modules';
import { Swiper as SwiperCore } from 'swiper/types';
import 'swiper/css/navigation'; //
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';




export default function SwiperCarousel({
  slides,
  width = '100%',
  height = '16rem',
  carouselType = 'default',
  autoplay = false,
  autoplayDelay = 3000,
  showDots = true,
}: SwiperCarouselProps) {

  const swiperRef = useRef<SwiperCore | null>(null);
  useEffect(() => {
    const handleResize = () => {
      
      if (swiperRef.current) {
        swiperRef.current.update();
        if (autoplay) {
          swiperRef.current.autoplay.start();
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <div className="mx-auto" style={{ width, height }}>
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[
          Autoplay,
          Pagination,
          EffectCoverflow,
            Navigation
        ]}
          navigation={true} // ⬅️ Enable arrows
        autoplay={
          autoplay
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
              }
            : false
        }
        pagination={showDots ? { clickable: true } : false}
        loop
        slidesPerView={1}
        effect={carouselType !== 'default' ? carouselType : undefined}
        coverflowEffect={
          carouselType === 'coverflow'
            ? {
                rotate: 30,
                stretch: 0,
                depth: 120,
                modifier: 1,
                slideShadows: true,
              }
            : undefined
        }
        cubeEffect={
          carouselType === 'cube'
            ? {
                shadow: true,
                slideShadows: true,
                shadowOffset: 30,
                shadowScale: 0.9,
              }
            : undefined
        }
        className="h-full"
      >
        {slides.map((content, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full flex items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white text-2xl shadow-xl">
              {content}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
