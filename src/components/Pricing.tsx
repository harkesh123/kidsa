"use client";

import { PRICING_PLANS, site } from "@/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { NavigateButton } from "@/components/ui/NavigateButton";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-brand-beige/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            <span className="text-brand-orange">Investment</span> in Your Child&apos;s Future
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our flexible plans designed to fit every family&apos;s needs and budget
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {PRICING_PLANS.map((plan, index) => (
            <Card
              key={index}
              className={`relative h-full flex flex-col min-h-[600px] ${
                plan.isPopular ? "ring-2 ring-orange-500 ring-opacity-50 scale-105" : ""
              }`}
              padding="lg"
            >
              {/* Popular badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge variant="orange" className="px-4 py-2 font-semibold">
                    <Icon name="Star" size={16} className="mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Plan Content */}
              <div className="flex flex-col h-full">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-brand-ink mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-brand-orange">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-2">/{plan.period}</span>
                  </div>
                  <p className="text-gray-600">
                    {plan.description}
                  </p>
                </div>

                {/* Included Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-brand-ink mb-3 flex items-center">
                    <Icon name="Check" size={16} className="text-brand-green mr-2" />
                    Included
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {plan.included.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <Icon name="Check" size={14} className="text-brand-green mr-2 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add-ons */}
                <div className="mb-8">
                  <h4 className="font-semibold text-brand-ink mb-3 flex items-center">
                    <Icon name="Plus" size={16} className="text-brand-orange mr-2" />
                    Optional Add-ons
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {plan.addOns.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <Icon name="Plus" size={14} className="text-brand-orange mr-2 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <NavigateButton
                    variant={plan.isPopular ? "primary" : "ghost"}
                    className="w-full"
                    href="/admissions"
                  >
                    Get Started
                  </NavigateButton>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Pricing Notes */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            {site.pricingNotes}
          </p>
          <p className="text-gray-600 mt-2">
            <a href="#contact" className="text-brand-orange hover:underline font-medium">
              Contact us
            </a>{" "}
            for custom plans and family discounts.
          </p>
        </div>
      </div>
    </section>
  );
}
