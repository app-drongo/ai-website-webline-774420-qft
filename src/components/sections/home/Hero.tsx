'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Clock } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  logoUrl:
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=120&fit=crop&crop=center',
  logoAlt: 'Webline Logo',
  badge: 'Simple Invoicing',
  title: 'Get Paid Faster with Hassle-Free Invoicing',
  subtitle:
    'Professional invoices in seconds, not hours. Built for freelancers and small businesses who value simplicity over complexity.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: [
    'Create invoices in under 30 seconds',
    'Automated payment reminders',
    'Get paid 3x faster on average',
  ],
  trustText: 'Trusted by 10,000+ businesses worldwide',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="bg-background text-foreground min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <Image
              src={config.logoUrl}
              alt={config.logoAlt}
              width={80}
              height={80}
              className="rounded-2xl shadow-lg"
              data-editable-src="logoUrl"
            />
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur opacity-75"></div>
          </div>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <Badge
            variant="secondary"
            className={`bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Zap className="w-4 h-4 mr-2" />
            <span data-editable="badge">{config.badge}</span>
          </Badge>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span data-editable="title">{config.title}</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span data-editable="subtitle">{config.subtitle}</span>
        </p>

        {/* Features List */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {config.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground"
            >
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <span data-editable={`features[${idx}]`}>{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Button
            size="lg"
            onClick={handlePrimaryClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleSecondaryClick}
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
            className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300"
          >
            <Clock className="w-5 h-5 mr-2" />
            <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
          </Button>
        </div>

        {/* Trust Indicator */}
        <div
          className={`text-sm text-muted-foreground transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span data-editable="trustText">{config.trustText}</span>
        </div>
      </div>
    </section>
  );
}
