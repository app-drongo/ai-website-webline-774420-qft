'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  // Company section
  companyTitle: 'Product',
  companyLinks: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
  ],

  // Legal section
  legalTitle: 'Company',
  legalLinks: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  // Social section
  socialTitle: 'Support',
  socialLinks: [
    { label: 'Help Center', href: '/help' },
    { label: 'Documentation', href: '/docs' },
  ],

  // Copyright
  copyrightText: '© 2024 Webline. Simple invoicing for small business.',

  // Logo
  logoText: 'Webline',
  logoHref: '/',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  return (
    <footer id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo section */}
          <div className="col-span-2 md:col-span-1">
            <Button
              variant="ghost"
              className="p-0 h-auto font-bold text-lg hover:bg-transparent"
              onClick={() => handleNavigation(config.logoHref)}
              data-editable-href="logoHref"
              data-href={config.logoHref}
            >
              <span data-editable="logoText">{config.logoText}</span>
            </Button>
          </div>

          {/* Company links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h3>
            <nav className="space-y-2">
              {config.companyLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="p-0 h-auto justify-start text-muted-foreground hover:text-foreground hover:bg-transparent"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`companyLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Legal links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">
              <span data-editable="legalTitle">{config.legalTitle}</span>
            </h3>
            <nav className="space-y-2">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="p-0 h-auto justify-start text-muted-foreground hover:text-foreground hover:bg-transparent"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Social links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">
              <span data-editable="socialTitle">{config.socialTitle}</span>
            </h3>
            <nav className="space-y-2">
              {config.socialLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="p-0 h-auto justify-start text-muted-foreground hover:text-foreground hover:bg-transparent"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`socialLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>
        </div>

        {/* Separator */}
        <Separator className="mb-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
