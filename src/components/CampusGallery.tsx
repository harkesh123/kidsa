import Image from 'next/image';
import { Card } from '@/components/ui/Card';

const campusImages = [
  {
    src: 'https://picsum.photos/400/300?random=20',
    alt: 'Children engaged in creative art activities in our bright, well-equipped classroom',
    title: 'Art & Creativity Room'
  },
  {
    src: 'https://picsum.photos/400/300?random=21',
    alt: 'Safe outdoor playground with modern equipment for physical development',
    title: 'Outdoor Playground'
  },
  {
    src: 'https://picsum.photos/400/300?random=22',
    alt: 'Spacious library corner with colorful books for early reading development',
    title: 'Reading Corner'
  },
  {
    src: 'https://picsum.photos/400/300?random=23',
    alt: 'Clean, modern dining area where children enjoy nutritious meals together',
    title: 'Dining Area'
  }
];

export default function CampusGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            Our Campus
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a glimpse into our thoughtfully designed spaces where learning comes alive
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {campusImages.map((image, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300" padding="sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
              </div>
              <div className="pt-4">
                <h3 className="font-semibold text-brand-ink text-center">
                  {image.title}
                </h3>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Want to see more? Schedule a personalized campus tour
          </p>
          <a
            href="/admissions"
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-orange text-white rounded-xl font-medium hover:bg-brand-orange/90 transition-colors focus-ring"
          >
            Book a Tour
          </a>
        </div>
      </div>
    </section>
  );
}
