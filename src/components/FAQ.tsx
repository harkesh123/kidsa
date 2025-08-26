'use client';

import { useState } from 'react';
import { site } from '@/constants';
import { Icon } from '@/components/ui/Icon';
import { Card } from '@/components/ui/Card';

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-brand-beige to-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our programs, admissions, and policies
          </p>
        </div>

        <div className="space-y-4">
          {site.faq.map((item, index) => (
            <Card key={index} className="overflow-hidden transition-all duration-300">
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between focus-ring"
                aria-expanded={openItems.includes(index)}
              >
                <h3 className="text-lg font-semibold text-brand-ink pr-8">
                  {item.q}
                </h3>
                <Icon
                  name={openItems.includes(index) ? "ChevronUp" : "ChevronDown"}
                  size={20}
                  className={`text-brand-orange transition-transform duration-300 flex-shrink-0 ${
                    openItems.includes(index) ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openItems.includes(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-4 pt-0">
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Still have questions? We&apos;re here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${site.contact.phone}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange text-white rounded-xl font-medium hover:bg-brand-orange/90 transition-colors focus-ring"
            >
              <Icon name="Phone" size={18} />
              Call Us
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 border border-brand-orange text-brand-orange rounded-xl font-medium hover:bg-brand-orange/10 transition-colors focus-ring"
            >
              <Icon name="Mail" size={18} />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
