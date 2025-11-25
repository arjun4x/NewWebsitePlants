 'use client'
 import {  Variants } from "framer-motion";
 export const floatingParticlesVariants: Variants = {
  initial: (i: number) => {
    // Check if window exists (important for SSR safety)
    const width = typeof window !== "undefined" ? window.innerWidth : 300;
    const height = typeof window !== "undefined" ? window.innerHeight : 300;

    return {
      x: Math.random() * width,
      y: Math.random() * height,
    };
  },
  animate: (i: number) => ({
    y: [0, -30, 0],
    opacity: [0.3, 0.7, 0.3],
    transition: {
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      delay: Math.random() * 2,
    },
  }),
};

export  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6
      }
    }
  };

 export const itemVariants: Variants = {
    hidden: { 
      y: 20, 
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };


   export const buttonShineVariants: Variants = {
    initial: { x: '-100%' },
    hover: { 
      x: '200%',
      transition: { 
        duration: 0.8, 
        ease: "easeInOut" 
      }
    }
  };

  export const errorVariants: Variants = {
    initial: { 
      opacity: 0, 
      y: -10,
      scale: 0.95
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };
