import React from 'react';
import { WEDDING_DATE, LOCATION } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[100dvh] flex items-end justify-center overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{ backgroundImage: 'url("/images/hero-mobile.jpg")' }}
      >
        <div className="absolute inset-0 hero-vignette" />
      </div>

      <div 
        className="absolute inset-0 z-0 hidden bg-cover bg-center bg-no-repeat bg-fixed md:block"
        style={{ backgroundImage: 'url("/images/hero.jpg")' }}
      >
        <div className="absolute inset-0 hero-vignette" />
      </div>

      <div className="absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-black/20 to-transparent" />

      <div className="relative z-20 w-full max-w-6xl text-center text-white">
        <h1 className="text-balance font-serif text-6xl leading-[0.88] tracking-[-0.04em] text-white md:text-8xl lg:text-[8rem]">
          Barron <span className="mx-1 italic font-normal text-white/80">&</span> Nina
        </h1>
        <div className="mx-auto mt-5 h-px w-24 bg-white/40" />
        <div className="mt-5 flex flex-col items-center justify-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:flex-row md:gap-5 md:text-xs">
          <span>{WEDDING_DATE}</span>
          <span className="hidden md:inline-block h-1 w-1 rounded-full bg-white/50"></span>
          <span>{LOCATION}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;