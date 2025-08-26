import { STATS } from "@/constants";
import { Icon } from "@/components/ui/Icon";

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-beige to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-brand-orange">Trusted</span> by Families Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence has earned the trust of thousands of families seeking quality education and care
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, index) => {
            const colors = [
              'text-brand-orange',
              'text-brand-teal',
              'text-brand-purple',
              'text-brand-blue'
            ];
            
            return (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-brand-orange/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                    <Icon name={stat.icon as keyof typeof import('lucide-react').icons} size={32} className={colors[index]} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className={`text-4xl md:text-5xl font-bold ${colors[index]} group-hover:scale-110 transition-transform duration-300`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium text-lg">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
