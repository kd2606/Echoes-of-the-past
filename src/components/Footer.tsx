import { Facebook, Instagram, Youtube, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

const footerLinks = {
  explore: [
    { name: 'All Temples', href: '#temples' },
    { name: '3D Explorer', href: '#explorer' },
    { name: 'VR Tours', href: '#vr' },
    { name: 'Blog', href: '#stories' },
  ],
  learn: [
    { name: 'Premium Content', href: '#premium' },
    { name: 'School Programs', href: '#schools' },
    { name: 'Artisan Marketplace', href: '#artisans' },
    { name: 'Webinars', href: '#premium' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Mission', href: '#about' },
    { name: 'Contact', href: '#contact' },
    { name: 'Careers', href: '#' },
  ],
  support: [
    { name: 'FAQ', href: '#faq' },
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Help Center', href: '#help' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[var(--temple-deep-blue)] text-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--temple-saffron)] to-[var(--temple-gold)] flex items-center justify-center">
                <span>🕉️</span>
              </div>
              <span className="font-medium text-white">Echoes of the Past</span>
            </div>
            <p className="text-sm text-white/80 mb-6 max-w-sm">
              Discover India's ancient temple heritage through immersive 3D experiences,
              VR tours, and engaging stories that bring history to life.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[var(--temple-saffron)] flex-shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-xs text-white/60 uppercase tracking-wider font-medium mb-0.5">Lead Developer</span>
                  <a href="mailto:dewangankrrish50@gmail.com" className="text-white/90 hover:text-[var(--temple-saffron)] transition-colors">
                    dewangankrrish50@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--temple-saffron)]" />
                <a href="tel:+911234567890" className="text-white/90 hover:text-[var(--temple-saffron)] transition-colors">
                  +91 123 456 7890
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--temple-saffron)] flex-shrink-0 mt-0.5" />
                <span className="text-white/80">
                  Heritage Tower, Connaught Place<br />New Delhi - 110001, India
                </span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h4 className="mb-4 text-white">Explore</h4>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--temple-saffron)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Learn</h4>
            <ul className="space-y-2">
              {footerLinks.learn.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--temple-saffron)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--temple-saffron)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--temple-saffron)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-white/10 rounded-lg p-6 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="mb-2 text-white">Subscribe to Our Newsletter</h3>
            <p className="text-sm text-white/80 mb-4">
              Get weekly temple trivia, VR tour updates, and exclusive content!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-foreground flex-1"
              />
              <Button className="bg-[var(--temple-saffron)] hover:bg-[var(--temple-saffron)]/90 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--temple-saffron)] transition-colors text-white"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--temple-saffron)] transition-colors text-white"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--temple-saffron)] transition-colors text-white"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--temple-saffron)] transition-colors text-white"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span>🏆 UNESCO Partner</span>
            <span>•</span>
            <span>🌍 500K+ Users</span>
            <span>•</span>
            <span>⭐ 4.9/5 Rating</span>
          </div>
        </div>

        <Separator className="bg-white/20 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>© 2025 Echoes of the Past. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>

        {/* Analytics & SEO Note */}
        <div className="mt-8 p-4 bg-white/5 rounded-lg text-center">
          <p className="text-xs text-white/40">
            Analytics powered by Google Analytics • Optimized for SEO • WCAG 2.1 AA Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
