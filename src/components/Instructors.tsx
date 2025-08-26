import { INSTRUCTORS } from "@/constants";
import Image from "next/image";
import { Star } from "lucide-react";

export default function Instructors() {
  return (
    <section id="instructors" className="py-16 lg:py-24 bg-[#FFF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Expert Instructors
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet our dedicated team of qualified educators who are passionate about child development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {INSTRUCTORS.map((instructor, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 group">
              {/* Image */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                </div>
                
                {/* Decorative element */}
                <div className="absolute -top-2 -right-8 w-8 h-8 bg-[#FF914D] rounded-full"></div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {instructor.name}
                  </h3>
                  <p className="text-[#FF914D] font-medium">
                    {instructor.title}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(instructor.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {instructor.rating}
                  </span>
                </div>

                {/* Social links */}
                <div className="flex justify-center space-x-4 pt-4">
                  <div className="w-8 h-8 bg-[#4DA6FF] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <span className="text-white text-sm">f</span>
                  </div>
                  <div className="w-8 h-8 bg-[#14B8A6] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <span className="text-white text-sm">t</span>
                  </div>
                  <div className="w-8 h-8 bg-[#8B5CF6] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <span className="text-white text-sm">in</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
