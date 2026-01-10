'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { Check, Zap, Shield, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const storySteps = [
  {
    icon: Globe,
    title: 'Global Precision',
    description: 'Multi-constellation GNSS tracking with GPS, GLONASS, BeiDou, Galileo and QZSS for maximum satellite coverage anywhere in the world.',
    highlight: 'RTK accuracy to 8mm horizontal',
  },
  {
    icon: Zap,
    title: 'IMU Technology',
    description: 'Advanced Inertial Measurement Unit allows tilt measurements up to 60° without leveling the pole. Work faster, measure more.',
    highlight: 'No more bubble leveling',
  },
  {
    icon: Shield,
    title: 'Built to Last',
    description: 'IP68 rated housing withstands dust, water submersion, and extreme conditions. Surveyors trust SOUTH in any environment.',
    highlight: 'IP68 waterproof rating',
  },
  {
    icon: Check,
    title: 'All-Day Power',
    description: 'Hot-swappable dual batteries provide up to 16 hours of continuous operation. Never stop working due to power issues.',
    highlight: '16+ hours battery life',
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

      {/* Sticky Device */}
      <div
        ref={deviceRef}
        className="absolute left-0 top-0 w-1/2 h-screen hidden lg:flex items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        <div className="device-image relative w-80 h-[500px] transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          {/* Device frame */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden border-2 border-[rgba(255,255,255,0.15)] shadow-2xl shadow-[#D4754B]/20">
            <Image
              src="https://placehold.co/400x600/1E1C1D/D4754B?text=Galaxy+G7+Pro"
              alt="SOUTH Galaxy G7 Pro"
              fill
              className="object-cover"
              sizes="400px"
            />
            {/* Glass reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          </div>
          {/* Ambient glow */}
          <div className="absolute -inset-8 bg-[#D4754B]/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -inset-4 bg-[#DA8F65]/10 rounded-full blur-2xl -z-10" />
        </div>
      </div>

      {/* Scrolling Content */}
      <div ref={stepsRef} className="relative lg:ml-[50%] lg:w-1/2 px-6 lg:px-16">
        {/* Intro */}
        <div className="min-h-screen flex items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#D4754B] mb-4">Introducing</p>
            <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Galaxy G7 Pro
            </h2>
            <p className="text-xl text-muted-foreground max-w-lg">
              The most advanced GNSS receiver ever built. Scroll to discover what makes it extraordinary.
            </p>
          </div>
        </div>

        {/* Story Steps */}
        {storySteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="story-step min-h-screen flex items-center">
              <div className="max-w-lg">
                <div className="step-icon inline-flex p-4 rounded-2xl bg-[rgba(212,117,75,0.15)] border border-[rgba(212,117,75,0.3)] text-[#D4754B] mb-6">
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
                <div className="step-highlight inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)]">
                  <Check className="h-5 w-5 text-[#D4754B]" />
                  <span className="text-[#D4754B] font-medium">{step.highlight}</span>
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
