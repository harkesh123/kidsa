import { FEATURES } from "@/constants";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            Why Families <span className="text-brand-orange">Choose Us</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover what makes our playschool the perfect place for your child&apos;s early development and learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300" padding="lg">
              <div className="w-16 h-16 mx-auto mb-6 bg-brand-orange/10 rounded-xl flex items-center justify-center">
                <Icon name={feature.icon as keyof typeof import('lucide-react').icons} size={32} className="text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-brand-ink mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
