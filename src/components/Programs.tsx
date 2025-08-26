import { PROGRAMS } from "@/constants";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

export default function Programs() {
  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            <span className="text-brand-orange">Programs</span> Designed for Every Age
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our carefully crafted programs meet children at their developmental stage, fostering growth through play, creativity, and discovery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program, index) => (
            <Card key={index} className="h-full min-h-[400px] flex flex-col hover:shadow-lg transition-all duration-300">
              <div className="flex-grow flex flex-col">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 bg-brand-orange/10 rounded-xl flex items-center justify-center">
                  <Icon name={program.icon as keyof typeof import('lucide-react').icons} size={32} className="text-brand-orange" />
                </div>

                {/* Content */}
                <div className="flex-grow text-center">
                  <h3 className="text-xl font-bold text-brand-ink mb-3">
                    {program.title}
                  </h3>
                  
                  <Badge variant="orange" className="mb-4">
                    {program.age}
                  </Badge>
                  
                  <div className="space-y-3 mb-6">
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Timing:</span> {program.timing}
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Ratio:</span> {program.ratio}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-brand-ink text-sm">Key Outcomes:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {program.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-center justify-center gap-2">
                          <Icon name="Check" size={14} className="text-brand-green flex-shrink-0" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Button */}
                <div className="mt-6">
                  <button className="w-full bg-brand-orange/10 text-brand-orange px-6 py-3 rounded-xl font-medium hover:bg-brand-orange hover:text-white transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Enhanced Bottom CTA with new colors */}
        <div className="text-center mt-20">
          <button className="bg-gradient-to-r from-[var(--primary-coral)] to-[var(--primary-coral-light)] text-white px-12 py-5 rounded-full text-lg font-bold hover:from-[var(--primary-coral-light)] hover:to-[var(--primary-coral-dark)] transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1">
            View All Programs
          </button>
        </div>
      </div>
    </section>
  );
}
