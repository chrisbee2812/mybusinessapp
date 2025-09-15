import Link from 'next/link';
import { Briefcase, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-4 col-span-2 md:col-span-1">
             <Link href="/" className="flex items-center space-x-2 text-lg font-bold font-headline">
                <Briefcase className="h-6 w-6 text-primary" />
                <span>Service Hub</span>
            </Link>
            <p className="text-sm text-muted-foreground">Your one-stop solution for business services.</p>
             <div className="flex space-x-4">
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></Link>
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={20} /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider uppercase text-sm">Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/services/business-consulting" className="text-muted-foreground hover:text-primary transition-colors">Business Consulting</Link></li>
              <li><Link href="/services/digital-marketing" className="text-muted-foreground hover:text-primary transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services/financial-advisory" className="text-muted-foreground hover:text-primary transition-colors">Financial Advisory</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">All Services</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider uppercase text-sm">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider uppercase text-sm">Contact</h3>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>123 Business Rd, Suite 100</p>
              <p>Businesstown, ST 12345</p>
              <p>contact@servicehub.com</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Service Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
