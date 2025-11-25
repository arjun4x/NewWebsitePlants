import React from 'react';


export interface SwiperCarouselProps {
  slides: React.ReactNode[];
  width?: string;
  height?: string;
  carouselType?: 'default' | 'coverflow' | 'cube' | 'cards' | 'flip';
  autoplay?: boolean;
  autoplayDelay?: number;
  showDots?: boolean;
}



export type  CarouselItem = {
  _id: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  isExternal: boolean;
  productId: string;
  title: string;
  __v: number;
};


export type CategoryFormType = {
  categoryName: string;
  categoryDescription:string;
  imageUrl?: string;
  imageFile?: FileList;
};