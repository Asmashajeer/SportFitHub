

import { Button } from '@/components/ui/Button';


const HeroSection = () => {

  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center bg-no-repeat text-app-text top-10 flex pt-20 overflow-hidden justify-start"
       style={{
        backgroundImage: "url('/images/sportfithub-hero.png')",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/25"></div>
    
      {/* Glow Blobs - Using your primary color variable */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-125 h-125 bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-125 h-125 bg-primary/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container px-6  relative z-10 left-0">
        <div className="max-w-md start-0 ">
          {/* Headline */}

          <h4 className="text-2xl text-left  md:text-5xl font-sans font-bold mb-6  tracking-tighter  ">
            Transform Your <br />
            <span className="bg-linear-to-r from-primary to-emerald-400   bg-clip-text text-transparent">
              Game
            </span>
            , <br />
            Transform Your Life
          </h4>

          {/* Subtext - Using slate-400 to match your placeholder style */}
          <p className="text-md md:text-md text-slate-400 mb-10 max-w-lg font-me leading-relaxed">
            Elite coaching, personalized training plans, and a high-performance
            community that pushes you to exceed your limits.
          </p>

          {/* CTA Buttons - Utilizing your .btn-primary and .btn-secondary */}
          <div className="flex flex-col sm:flex-row gap-4">        

            
              <Button  size="lg" className="border-2"  
              onClick={() => {
                  document.getElementById('Sports')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Start your journey
              </Button>
           
          </div>
         
        </div>
      </div>

      {/* Decorative side element */}
      <div className="absolute right-0 bottom-0 opacity-[0.03] select-none pointer-events-none hidden lg:block">
        <h2 className="text-[250px] font-black leading-none text-primary translate-y-1/4 translate-x-1/4 italic">
          FIT
        </h2>
      </div>
    </section>
  );
};

export default HeroSection;
