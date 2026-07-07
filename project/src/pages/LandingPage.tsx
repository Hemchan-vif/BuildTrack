import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Users,
  DollarSign,
  Package,
  FileText,
  ChevronLeft,
  ChevronRight,
  Star,
  Menu,
  X,
  ArrowRight,
  Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Hero background images
const heroImages = [
  'https://images.unsplash.com/photo-1541976590-713941681591?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1503387762-592a583f8b43?w=1920&h=1080&fit=crop',
];

const features = [
  {
    icon: FolderKanban,
    title: 'Project Management',
    description: 'Streamline project planning, execution, and monitoring with comprehensive tools for scheduling, resource allocation, and milestone tracking.',
  },
  {
    icon: MapPin,
    title: 'Site Monitoring',
    description: 'Real-time site monitoring with progress tracking, photo documentation, and activity feeds to keep stakeholders informed.',
  },
  {
    icon: Users,
    title: 'Workforce Management',
    description: 'Manage your workforce efficiently with attendance tracking, shift scheduling, and team allocation tools.',
  },
  {
    icon: DollarSign,
    title: 'Budget & Analytics',
    description: 'Comprehensive budget management with expense tracking, cost analysis, and financial reporting dashboards.',
  },
  {
    icon: Package,
    title: 'Material Tracking',
    description: 'Track inventory levels, procurement requests, and material allocation across all your construction sites.',
  },
  {
    icon: FileText,
    title: 'Reporting',
    description: 'Generate detailed reports with customizable templates, PDF exports, and document management capabilities.',
  },
];

const trustedLogos = [
  'DLF', 'L&T Construction', 'Tata Projects', 'Godrej Properties', 'Shapoorji Pallonji', ' Brigade Group'
];

const testimonials = [
  {
    quote: "BuildTrack has transformed how we manage our construction projects. The real-time monitoring and reporting features have improved our project delivery timelines by 30%.",
    author: "Arun Kumar",
    role: "Project Director",
    company: "Metro Infrastructure Pvt. Ltd.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "The workforce management module alone has saved us countless hours in attendance tracking and shift scheduling. Highly recommend for any construction firm.",
    author: "Priya Sharma",
    role: "HR Manager",
    company: "Skyline Builders",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Budget tracking and financial analytics have given us unprecedented visibility into our project costs. BuildTrack is now essential to our operations.",
    author: "Vikram Singh",
    role: "Finance Controller",
    company: "Prime Construction Co.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  }
];

const faqs = [
  {
    question: "What types of construction projects does BuildTrack support?",
    answer: "BuildTrack is designed for all types of construction projects including residential complexes, commercial buildings, infrastructure projects, industrial facilities, and remodeling works. Our flexible platform adapts to projects of any scale."
  },
  {
    question: "Can I track multiple construction sites simultaneously?",
    answer: "Yes, BuildTrack supports multi-site management. You can monitor and manage multiple construction sites from a single dashboard, with dedicated views for each location's progress, workforce, and resources."
  },
  {
    question: "Is BuildTrack suitable for small construction companies?",
    answer: "Absolutely. BuildTrack is scalable and works for businesses of all sizes. Small construction firms benefit from our comprehensive tools just as much as large enterprises, with flexible pricing plans to match your needs."
  },
  {
    question: "How does BuildTrack handle workforce attendance tracking?",
    answer: "Our workforce module includes digital attendance tracking with biometric integration support, GPS-based check-ins, leave management, and detailed attendance reports. The system works both online and offline for remote sites."
  },
  {
    question: "What integrations does BuildTrack support?",
    answer: "BuildTrack integrates with popular accounting software, project management tools, cloud storage services, and communication platforms. We also offer API access for custom integrations with your existing systems."
  },
  {
    question: "Is my project data secure on BuildTrack?",
    answer: "Security is our top priority. BuildTrack uses enterprise-grade encryption, regular security audits, role-based access controls, and compliant data storage to ensure your project information remains safe and private."
  }
];

const carouselImages = [
  { url: 'https://images.unsplash.com/photo-1504307651254-35680f358dfd?w=800&h=500&fit=crop', title: 'Highway Construction Project' },
  { url: 'https://images.unsplash.com/photo-1503387762-592a583f8b43?w=800&h=500&fit=crop', title: 'Commercial Complex Development' },
  { url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f9?w=800&h=500&fit=crop', title: 'Bridge Infrastructure' },
  { url: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=800&h=500&fit=crop', title: 'Residential Township' },
];

// Fix: Import MapPin
import { MapPin, FolderKanban } from 'lucide-react';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const heroImageIndex = 0;
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextCarousel = () => setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
  const prevCarousel = () => setCarouselIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      {/* Navbar */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'mx-auto mt-4 max-w-2xl rounded-full glass-strong shadow-soft-lg'
            : 'w-full glass'
        )}
      >
        <div className={cn('flex items-center justify-between', scrolled ? 'px-6 py-3' : 'px-8 py-4')}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#191979] rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className={cn('font-bold text-[#191979]', scrolled ? 'text-lg' : 'text-xl')}>
              BuildTrack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className={cn('hidden md:flex items-center', scrolled ? 'gap-6' : 'gap-8')}>
            <Link to="#features" className="text-sm font-medium text-[#5C5F6D] hover:text-[#191979] transition-colors">
              Features
            </Link>
            <Link to="#about" className="text-sm font-medium text-[#5C5F6D] hover:text-[#191979] transition-colors">
              About
            </Link>
            <Link to="#testimonials" className="text-sm font-medium text-[#5C5F6D] hover:text-[#191979] transition-colors">
              Testimonials
            </Link>
            <Link to="#faq" className="text-sm font-medium text-[#5C5F6D] hover:text-[#191979] transition-colors">
              FAQ
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className={cn('hidden md:flex items-center', scrolled ? 'gap-3' : 'gap-4')}>
            <Link to="/login">
              <Button variant="ghost" className="text-[#191979] font-medium">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-[#191979] hover:bg-[#141461] text-white rounded-xl">
                Register
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#191979]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 bg-white rounded-2xl shadow-soft-lg border border-[#E5E7EB] p-4 space-y-4">
            <Link to="#features" className="block py-2 text-[#1A1A2E] font-medium">Features</Link>
            <Link to="#about" className="block py-2 text-[#1A1A2E] font-medium">About</Link>
            <Link to="#testimonials" className="block py-2 text-[#1A1A2E] font-medium">Testimonials</Link>
            <Link to="#faq" className="block py-2 text-[#1A1A2E] font-medium">FAQ</Link>
            <div className="pt-4 border-t border-[#E5E7EB] flex gap-3">
              <Link to="/login" className="flex-1">
                <Button variant="outline" className="w-full rounded-xl">Login</Button>
              </Link>
              <Link to="/register" className="flex-1">
                <Button className="w-full bg-[#191979] hover:bg-[#141461] text-white rounded-xl">Register</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroImages[heroImageIndex]}
            alt="Construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#191979]/95 via-[#191979]/85 to-[#191979]/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <Shield className="w-4 h-4 text-[#C9A227]" />
            <span className="text-white/90 text-sm">Trusted by 500+ construction companies</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto mb-6 leading-tight">
            Build Smarter.{' '}
            <span className="text-[#C9A227]">Manage Better.</span>
            <br />
            Deliver On Time.
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            The complete construction project management platform for modern infrastructure.
            Track projects, manage workforce, control budgets — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <Button className="bg-[#C9A227] hover:bg-[#A8841F] text-white text-lg px-8 py-6 rounded-2xl shadow-soft-lg">
                Register Organization
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#191979] text-lg px-8 py-6 rounded-2xl">
                Login to Dashboard
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">500+</p>
              <p className="text-white/60 text-sm mt-1">Companies</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">10K+</p>
              <p className="text-white/60 text-sm mt-1">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">50K+</p>
              <p className="text-white/60 text-sm mt-1">Users</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#C9A227] uppercase tracking-wider mb-2">Features</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Everything You Need to Build Better
            </h2>
            <p className="text-[#5C5F6D] max-w-2xl mx-auto">
              Comprehensive tools designed specifically for construction professionals.
              From project planning to final delivery, we've got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] hover:bg-white hover:shadow-soft-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#191979] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C9A227] transition-colors">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A2E] mb-3">{feature.title}</h3>
                <p className="text-[#5C5F6D] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#C9A227] uppercase tracking-wider mb-2">Our Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E]">
              Projects Powered by BuildTrack
            </h2>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
              >
                {carouselImages.map((image, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative aspect-[16/9] md:aspect-[21/9]">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-8 left-8">
                        <p className="text-white text-xl md:text-2xl font-semibold">{image.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <button
              onClick={prevCarousel}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#191979]" />
            </button>
            <button
              onClick={nextCarousel}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#191979]" />
            </button>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCarouselIndex(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    index === carouselIndex ? 'w-8 bg-[#191979]' : 'bg-[#E5E7EB]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 bg-white border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-[#5C5F6D] mb-8">
            Trusted by leading construction organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {trustedLogos.map((logo, index) => (
              <div
                key={index}
                className="text-2xl font-bold text-[#9CA3AF] hover:text-[#191979] transition-colors cursor-default"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#C9A227] uppercase tracking-wider mb-2">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-[#5C5F6D] max-w-2xl mx-auto">
              Hear from construction professionals who have transformed their operations with BuildTrack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-soft hover:shadow-soft-md transition-shadow"
              >
                {/* Quote Icon */}
                <div className="text-[#C9A227] mb-4">
                  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                  </svg>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#C9A227] fill-[#C9A227]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#5C5F6D] mb-6 leading-relaxed">{testimonial.quote}</p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-[#E5E7EB]">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#1A1A2E]">{testimonial.author}</p>
                    <p className="text-sm text-[#5C5F6D]">{testimonial.role}</p>
                    <p className="text-sm text-[#C9A227]">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#C9A227] uppercase tracking-wider mb-2">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[#5C5F6D]">
              Everything you need to know about BuildTrack and how it can help your construction business.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#F7F8FA] rounded-2xl px-6 border border-[#E5E7EB]"
              >
                <AccordionTrigger className="text-left text-[#1A1A2E] font-medium hover:text-[#191979] py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#5C5F6D] pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#191979] to-[#141461]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Construction Management?
          </h2>
          <p className="text-white/70 mb-10 text-lg">
            Join hundreds of construction companies already using BuildTrack to deliver projects on time and within budget.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <Button className="bg-[#C9A227] hover:bg-[#A8841F] text-white text-lg px-8 py-6 rounded-2xl shadow-soft-lg">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#191979] text-lg px-8 py-6 rounded-2xl">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#191979] rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">BuildTrack</span>
              </div>
              <p className="text-white/60 mb-6 max-w-sm">
                Empowering construction professionals with intelligent project management solutions since 2020.
              </p>

              {/* Newsletter */}
              <div className="mb-6">
                <p className="text-sm font-medium text-white mb-3">Subscribe to our newsletter</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-[#C9A227]"
                  />
                  <Button className="bg-[#C9A227] hover:bg-[#A8841F] text-white px-4 rounded-xl">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A227] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A227] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A227] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="font-semibold text-white mb-4">Product</p>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Features</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Pricing</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Integrations</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">API</a></li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">Company</p>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">About Us</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Careers</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Blog</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">Support</p>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Help Center</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Documentation</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#C9A227] transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2024 BuildTrack. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy</a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms</a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
