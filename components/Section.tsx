import React, { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  altBg?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "", altBg = false }) => {
  return (
    <section id={id} className={`font-sans uppercase py-24 md:py-36 ${altBg ? 'bg-stone-100/75' : 'bg-stone-50/55'} ${className}`}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-16 text-center md:mb-20">
          {subtitle && (
            <span className="mb-4 block text-[11px] font-medium uppercase tracking-[0.34em] text-sage-600 md:text-xs">
              {subtitle}
            </span>
          )}
          <h2 className="text-balance font-sans text-4xl font-light leading-none tracking-[0.12em] text-stone-800 md:text-5xl lg:text-6xl">
            {title}
          </h2>
          <div className="mx-auto mt-6 h-px w-20 bg-stone-300"></div>
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;