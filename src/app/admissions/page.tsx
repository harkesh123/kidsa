'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { NavigateButton } from '@/components/ui/NavigateButton';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { PROGRAMS } from '@/constants';

const admissionSchema = z.object({
  parentName: z.string().min(2, 'Name must be at least 2 characters'),
  childName: z.string().min(2, 'Child name must be at least 2 characters'),
  childDob: z.string().min(1, 'Date of birth is required'),
  program: z.string().min(1, 'Please select a program'),
  phone: z.string().regex(/^[+]?[\d\s-()]{10,}$/, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  tourDate: z.string().min(1, 'Please select a preferred tour date'),
  message: z.string().optional()
});

type AdmissionForm = z.infer<typeof admissionSchema>;

const steps = [
  { id: 1, title: 'Parent Details', icon: 'User' },
  { id: 2, title: 'Child Details', icon: 'Baby' },
  { id: 3, title: 'Program & Tour', icon: 'Calendar' },
  { id: 4, title: 'Confirmation', icon: 'CheckCircle' }
];

export default function AdmissionsPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch
  } = useForm<AdmissionForm>({
    resolver: zodResolver(admissionSchema),
    mode: 'onChange'
  });

  const watchedValues = watch();

  const nextStep = async () => {
    let fieldsToValidate: (keyof AdmissionForm)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ['parentName', 'phone', 'email'];
        break;
      case 2:
        fieldsToValidate = ['childName', 'childDob'];
        break;
      case 3:
        fieldsToValidate = ['program', 'tourDate'];
        break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data: AdmissionForm) => {
    console.log('Form submitted:', data);
    
    // Generate ICS file for tour
    generateICSFile(data);
    setIsSubmitted(true);
  };

  const generateICSFile = (data: AdmissionForm) => {
    const startDate = new Date(data.tourDate);
    startDate.setHours(10, 0, 0, 0); // 10 AM
    const endDate = new Date(startDate);
    endDate.setHours(11, 0, 0, 0); // 11 AM

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kidsa Playschool//EN',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(startDate)}`,
      `DTEND:${formatDate(endDate)}`,
      `SUMMARY:Campus Tour - Kidsa Playschool`,
      `DESCRIPTION:Campus tour for ${data.childName} (${data.program})`,
      `LOCATION:Kidsa Playschool Campus`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kidsa-tour.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-beige via-white to-brand-beige/50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full text-center" padding="lg">
          <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Check" size={32} className="text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-brand-ink mb-4">
            Application Submitted!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in Kidsa Playschool. We&apos;ll contact you within 24 hours to confirm your tour appointment.
          </p>
          <NavigateButton href="/" className="w-full">
            Return to Home
          </NavigateButton>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-beige via-white to-brand-beige/50 py-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
            Book Your Campus Tour
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take the first step in your child&apos;s educational journey. Schedule a personalized tour of our facilities.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4 overflow-x-auto pb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  currentStep >= step.id 
                    ? 'bg-brand-orange border-brand-orange text-white' 
                    : 'border-gray-300 text-gray-400'
                }`}>
                  <Icon name={step.icon as keyof typeof import('lucide-react').icons} size={20} />
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep >= step.id ? 'text-brand-orange' : 'text-gray-400'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-px ml-4 ${
                    currentStep > step.id ? 'bg-brand-orange' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Card className="max-w-2xl mx-auto" padding="lg">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Parent Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-ink mb-6">Parent Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    {...register('parentName')}
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    placeholder="Enter your full name"
                  />
                  {errors.parentName && (
                    <p className="text-red-500 text-sm mt-1">{errors.parentName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Child Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-ink mb-6">Child Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Child&apos;s Name *
                  </label>
                  <input
                    {...register('childName')}
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    placeholder="Enter child's full name"
                  />
                  {errors.childName && (
                    <p className="text-red-500 text-sm mt-1">{errors.childName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    {...register('childDob')}
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                  />
                  {errors.childDob && (
                    <p className="text-red-500 text-sm mt-1">{errors.childDob.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Program & Tour */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-ink mb-6">Program Selection & Tour</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Program *
                  </label>
                  <select
                    {...register('program')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                  >
                    <option value="">Select a program</option>
                    {PROGRAMS.map((program) => (
                      <option key={program.title} value={program.title}>
                        {program.title} ({program.age})
                      </option>
                    ))}
                  </select>
                  {errors.program && (
                    <p className="text-red-500 text-sm mt-1">{errors.program.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Tour Date *
                  </label>
                  <input
                    {...register('tourDate')}
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                  />
                  {errors.tourDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.tourDate.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    placeholder="Any specific questions or requirements..."
                  />
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-ink mb-6">Confirm Your Details</h3>
                
                <div className="space-y-4 bg-gray-50 p-6 rounded-xl">
                  <div>
                    <span className="font-medium text-gray-700">Parent: </span>
                    <span className="text-gray-900">{watchedValues.parentName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Child: </span>
                    <span className="text-gray-900">{watchedValues.childName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Date of Birth: </span>
                    <span className="text-gray-900">{watchedValues.childDob}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Program: </span>
                    <span className="text-gray-900">{watchedValues.program}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Tour Date: </span>
                    <span className="text-gray-900">{watchedValues.tourDate}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Contact: </span>
                    <span className="text-gray-900">{watchedValues.email}, {watchedValues.phone}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                type="button"
                variant="ghost"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={currentStep === 1 ? 'invisible' : ''}
              >
                <Icon name="ChevronLeft" size={18} className="mr-2" />
                Previous
              </Button>

              {currentStep < 4 ? (
                <Button type="button" onClick={nextStep}>
                  Next
                  <Icon name="ChevronRight" size={18} className="ml-2" />
                </Button>
              ) : (
                <Button type="submit">
                  Submit Application
                  <Icon name="Send" size={18} className="ml-2" />
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
