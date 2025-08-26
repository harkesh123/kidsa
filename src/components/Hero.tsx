"use client";

import { NavigateButton } from '@/components/ui/NavigateButton';
import { HERO } from "@/constants";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-beige via-white to-brand-beige/50 min-h-screen flex items-center overflow-hidden relative pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-ink leading-tight">
                <span className="block text-brand-orange">Where Learning</span>
                <span className="block">Meets Joy</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
                Nurturing young minds through play-based learning, creativity, and endless possibilities in a safe, loving environment.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <NavigateButton 
                href="/admissions"
                variant="primary"
              >
                Book a Tour
              </NavigateButton>
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Programs
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="text-center group">
                <div className="text-3xl font-bold text-brand-orange group-hover:scale-110 transition-transform duration-300">25+</div>
                <div className="text-sm text-gray-600 font-medium mt-1">Years Experience</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-brand-teal group-hover:scale-110 transition-transform duration-300">6,500+</div>
                <div className="text-sm text-gray-600 font-medium mt-1">Happy Students</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-brand-orange group-hover:scale-110 transition-transform duration-300">100+</div>
                <div className="text-sm text-gray-600 font-medium mt-1">Expert Teachers</div>
              </div>
            </div>
          </div>

          {/* Enhanced Hero Image with organic blob mask */}
          <div className="relative">
            <div className="relative w-full h-80 lg:h-96">
              {/* Organic blob background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-coral)] via-[var(--primary-coral-light)] to-[var(--secondary-turquoise)] rounded-[30px] transform rotate-3 shadow-xl"></div>
              
              {/* Image container with organic shape */}
              <div className="absolute inset-3 rounded-[25px] overflow-hidden shadow-xl ring-2 ring-white/50" style={{clipPath: 'polygon(20% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)'}}>
                <Image
                  src={HERO.image}
                  alt="Happy children at playschool"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating elements with organic positioning - smaller for banner */}
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[var(--soft-yellow)] to-[var(--primary-coral-light)] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-2xl">🎨</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-gradient-to-br from-[var(--secondary-turquoise)] to-[var(--secondary-turquoise-light)] rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-xl">📚</span>
              </div>
              <div className="absolute top-1/2 -right-5 w-8 h-8 bg-gradient-to-br from-[var(--soft-purple)] to-[var(--primary-coral-light)] rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-lg">⭐</span>
              </div>
              <div className="absolute top-1/4 -left-4 w-9 h-9 bg-gradient-to-br from-[var(--soft-green)] to-[var(--secondary-turquoise)] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-lg">🚀</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
