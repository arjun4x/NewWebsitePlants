'use client'
import React from 'react'
import axios from 'axios'
import { CarouselItem } from '../../Types/Common.types'
import GsapSwiperCarousel from '../Carousel/GsapSwiperCarousel';
import Image from "next/image";
import { useQuery } from '@tanstack/react-query';

const Slider = () => {
  const fetchSliderData = async () => {
      const baseUrl = process.env.NEXT_PUBLIC_lOCAL_URL || "http://localhost:3000"; 
    const res = await axios.get(`${baseUrl}/api/homeSliderResult`);
    return res?.data?.data?.carouselItems || []; // Return the data instead of setting state
  };

  const { data: sliderData = [], isLoading, isError, error } = useQuery({
    queryKey: ['sliderData'], // Fixed typo here too
    queryFn: fetchSliderData,
    suspense: true, 
     retry: false,
  gcTime: 0,
  enabled: typeof window !== "undefined", 
  });

  // if (isLoading) {
  //   return <p>Loading slider...</p>;
  // }

  if (isError && !isLoading) {
    console.error("Error fetching slider data:", error);
    return <p>Error loading slider</p>;
  }

  if (!sliderData.length && !isLoading) {
    return <p>No slider data available</p>;
  }

  const slides =   sliderData.length === 0 ?


   <div >
        <Image
          src='../../../public/imges/electronics.jpg'
          alt={"dfsfsd"}
          fill
          // priority={index === 0}
          className="object-cover"
        />
      </div>
      
      :

    sliderData?.map((item, index) => {
    return (
      <div key={item._id}>
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          priority={index === 0}
          className="object-cover"
        />
      </div>
    );
  }); 

  return (
    <GsapSwiperCarousel
      slides={slides}
      carouselType="coverflow"
      width="100%"
      height="600px"
      autoplay
      autoplayDelay={6000}
      showDots={true}
      showArrows={true} // 👈 Try this
    />
  );
}

export default Slider;