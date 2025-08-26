import { ABOUT } from "@/constants";
import Image from "next/image";
import { Check } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[var(--navy-blue)] text-[var(--off-white)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image with organic blob mask */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full h-96 lg:h-[500px]">
              {/* Organic background shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--secondary-turquoise)] via-[var(--primary-coral)] to-[var(--primary-coral-light)] rounded-[60px] transform -rotate-6 shadow-2xl"></div>
              
              {/* Image container with circular mask */}
              <div className="absolute inset-6 rounded-[50px] overflow-hidden shadow-2xl ring-4 ring-white/20">
                <Image
                  src={ABOUT.image}
                  alt="Child learning and playing"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Floating elements with organic positioning */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[var(--soft-yellow)] to-[var(--primary-coral)] rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <span className="text-4xl">🎯</span>
              </div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-[var(--soft-green)] to-[var(--secondary-turquoise)] rounded-full flex items-center justify-center shadow-xl animate-bounce">
                <span className="text-3xl">🌟</span>
              </div>
            </div>
          </div>

          {/* Content with enhanced typography */}
          <div className="space-y-10 order-1 lg:order-2">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--off-white)] leading-tight">
                <span className="text-[var(--primary-coral)]">Nurturing</span> Growth Through Play
              </h2>
              <p className="text-xl text-[var(--off-white)]/80 leading-relaxed">
                We believe every child is unique and deserves an environment where they can flourish, discover their passions, and build confidence for life&apos;s adventures.
              </p>
            </div>

            {/* Enhanced Features list with better spacing */}
            <div className="grid sm:grid-cols-2 gap-6">
              {ABOUT.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4 group">
                  <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-coral)] to-[var(--primary-coral-light)] rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[var(--off-white)] font-semibold text-lg group-hover:text-[var(--primary-coral)] transition-colors duration-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* Enhanced CTA with gradient */}
            <div className="pt-8">
              <button className="bg-gradient-to-r from-[var(--primary-coral)] to-[var(--primary-coral-light)] text-white px-12 py-5 rounded-full text-lg font-bold hover:from-[var(--primary-coral-light)] hover:to-[var(--primary-coral-dark)] transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1">
                Discover Our Story
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
