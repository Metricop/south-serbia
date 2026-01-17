'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { Check, Zap, Shield, Crosshair, Target, Gauge } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const storySteps = [
  {
    icon: Crosshair,
    title: 'Ultimate Precision',
    description: 'Industry-leading 1" angular accuracy combined with 1mm + 1ppm distance measurement ensures your surveys meet the highest standards.',
    highlight: '1" angle accuracy',
  },
  {
    icon: Zap,
    title: 'Blazing Fast Tracking',
    description: 'Advanced robotic tracking at 45°/s keeps up with the fastest prism movements. Never lose lock on your target.',
    highlight: '45°/s tracking speed',
  },
  {
    icon: Target,
    title: 'Extended Range',
    description: 'Reach up to 5000m with prism measurements and 1000m reflectorless. Cover more ground with fewer setups.',
    highlight: '5000m prism range',
  },
  {
    icon: Shield,
    title: 'Built for the Field',
    description: 'IP66 rated construction withstands dust, rain, and harsh job site conditions. The NS30 performs when conditions get tough.',
    highlight: 'IP66 weather sealed',
  },
];

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const device = deviceRef.current;
    const steps = stepsRef.current;

    if (!section || !device || !steps) return;

    const ctx = gsap.context(() => {
      // Pin the device while scrolling through steps
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: device,
        pinSpacing: false,
      });

      // Animate device on scroll
      const deviceImage = device.querySelector('.device-image');
      gsap.to(deviceImage, {
        rotateY: 15,
        rotateX: -5,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      // Animate each step
      const stepElements = steps.querySelectorAll('.story-step');
      stepElements.forEach((step, index) => {
        const content = step.querySelector('.step-content');
        const icon = step.querySelector('.step-icon');
        const highlight = step.querySelector('.step-highlight');

        gsap.set([content, highlight], { opacity: 0, x: 50 });
        gsap.set(icon, { scale: 0, rotation: -180 });

        ScrollTrigger.create({
          trigger: step,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => {
            gsap.to(icon, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.7)' });
            gsap.to(content, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
            gsap.to(highlight, { opacity: 1, x: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' });
          },
          onLeaveBack: () => {
            gsap.to(icon, { scale: 0, rotation: -180, duration: 0.3 });
            gsap.to([content, highlight], { opacity: 0, x: 50, duration: 0.3 });
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[400vh]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F12] via-[#1E1C1D] to-[#0F0F12]" />

      {/* Sticky Device - responsive sizing */}
      <div
        ref={deviceRef}
        className="absolute left-0 top-0 w-1/2 h-screen hidden lg:flex items-center justify-end pr-4 xl:pr-8"
        style={{ perspective: '1000px' }}
      >
        <div className="device-image relative w-full max-w-[400px] xl:max-w-[550px] 2xl:max-w-[700px] aspect-[7/9] transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          <Image
            src="https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-ns30-robotska-totalna-stanica-prednji-pogled.webp?v=1768649894"
            alt="SOUTH NS30 Robotic Total Station"
            fill
            className="object-contain drop-shadow-2xl"
            sizes="(max-width: 1280px) 400px, (max-width: 1536px) 550px, 700px"
          />
          {/* Subtle ambient glow */}
          <div className="absolute -inset-8 bg-[#d91f20]/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>

      {/* Scrolling Content */}
      <div ref={stepsRef} className="relative lg:ml-[50%] lg:w-1/2 px-6 lg:px-16">
        {/* Intro */}
        <div className="min-h-screen flex flex-col justify-center">
          {/* Mobile Product Image - shown only on mobile/tablet */}
          <div className="lg:hidden relative w-full max-w-[280px] sm:max-w-[320px] mx-auto mb-8 aspect-[7/9]">
            <Image
              src="https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-ns30-robotska-totalna-stanica-prednji-pogled.webp?v=1768649894"
              alt="SOUTH NS30 Robotic Total Station"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 640px) 280px, 320px"
            />
            <div className="absolute -inset-4 bg-[#d91f20]/10 rounded-full blur-3xl -z-10" />
          </div>

          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-widest text-[#d91f20] mb-4">Introducing</p>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
              NS30 Total Station
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
              Advanced robotic total station with superior tracking performance. Scroll to discover what makes it extraordinary.
            </p>
          </div>
        </div>

        {/* Story Steps */}
        {storySteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="story-step min-h-screen flex items-center">
              <div className="max-w-lg">
                <div className="step-icon inline-flex p-4 rounded-2xl bg-[rgba(217,31,32,0.15)] border border-[rgba(217,31,32,0.3)] text-[#d91f20] mb-6">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="step-content">
                  <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>
                <div className="step-highlight inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(217,31,32,0.1)] border border-[rgba(217,31,32,0.2)]">
                  <Check className="h-5 w-5 text-[#d91f20]" />
                  <span className="text-[#d91f20] font-medium">{step.highlight}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Outro */}
        <div className="min-h-screen flex items-center">
          <div>
            <h3 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to Upgrade?
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Join thousands of professional surveyors who trust SOUTH equipment for their most demanding projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
