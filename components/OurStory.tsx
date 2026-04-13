import React from 'react';
import Section from './Section';
import HowWeMet from './HowWeMet';

const OurStory: React.FC = () => {
  return (
    <Section id="story" title="Our Story" subtitle="How we met">
      <div className="mx-auto mb-12 max-w-3xl text-center text-lg leading-8 text-stone-600 md:mb-16">
        <p className="text-balance">
          It started on a snowy night in Toronto, then turned into years of flights, cities, dinners, and a kind of love that felt obvious almost immediately.
        </p>
      </div>

      <HowWeMet />

      <div className="editorial-card mx-auto mt-14 max-w-3xl rounded-[2rem] px-8 py-10 text-center md:mt-20 md:px-12">
        <p className="text-balance text-lg leading-8 text-stone-600 md:text-xl">
          Walk through our story in 8-bit, then come celebrate the next chapter with us in Miami.
        </p>
        <div className="pt-6 font-serif text-3xl italic text-stone-800">
          — B & N
        </div>
      </div>
    </Section>
  );
};

export default OurStory;
