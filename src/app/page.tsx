"use client";

import React from "react";
import { motion } from "framer-motion";
import { salonData } from "@/data/salon";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { ServiceCard } from "@/components/ServiceCard";
import { Star, MapPin, Clock, Phone, Instagram, Facebook, Scissors, Heart } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <main className="min-h-screen bg-dark text-white selection:bg-primary selection:text-white">
      <Navbar />
      <WhatsAppCTA variant="floating" />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-10" />
          <Image
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=70&w=1200&auto=format&fit=crop"
            alt="Natural Hair"
            fill
            priority
            className="object-cover scale-105"
            sizes="100vw"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-bold text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest mb-6">
              Expert Natural Hair Care In Lagos
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-8xl font-display font-black leading-[1.1] mb-6 uppercase tracking-tighter">
              THE HAIRCARE<span className="text-secondary italic">TAKERS</span>{" "}
              <span className="text-gradient">BEAUTY SALON.</span>
            </h1>
            <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed px-4 sm:px-0">
              Tailored natural hair treatments and styling dedicated to giving you the length and health you deserve.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="primary" asChild>
                <a href={salonData.bookingUrl} target="_blank" rel="noopener noreferrer">
                  Book Appointment
                </a>
              </Button>
              <WhatsAppCTA variant="inline" text="Chat on WhatsApp" />
            </div>

            {/* Stats */}
            <div className="mt-16 flex items-center justify-center gap-8 md:gap-16 border-t border-white/10 pt-10">
              <div className="text-center">
                <div className="text-3xl font-display font-black text-secondary">4.9/5</div>
                <div className="text-xs uppercase tracking-wider text-white/40 font-bold">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-black text-primary">500+</div>
                <div className="text-xs uppercase tracking-wider text-white/40 font-bold">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-black text-accent">Yaba</div>
                <div className="text-xs uppercase tracking-wider text-white/40 font-bold">Location</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-6xl font-display font-black mb-4">
                Our <span className="text-primary italic">Signature</span> Services
              </h2>
              <p className="text-white/60 max-w-xl text-lg">
                From specialized treatments to creative styling, we care for your hair with science and love.
              </p>
            </div>
            <Button variant="outline">View Full Menu</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {salonData.services.map((service, idx) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                price={service.price}
                image={service.image}
                className={idx === 1 ? "lg:scale-105 border-primary/40 z-10" : ""}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promo/Feature Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp} className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
            <div className="rounded-[40px] overflow-hidden border-8 border-white/5 rotate-2">
              <Image
                src="https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=70&w=800&auto=format&fit=crop"
                alt="Hair Styling"
                width={800}
                height={1000}
                className="w-full h-auto"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <Heart className="text-primary w-12 h-12 mb-6" />
            <h2 className="text-4xl md:text-5xl font-display font-black mb-8 leading-tight">
              Why We Are The Best For Your <span className="text-secondary tracking-tighter">Natural Texture</span>
            </h2>
            <ul className="space-y-6">
              {[
                "Science-backed hair consultations",
                "Scalp-first health philosophy",
                "Specialized hydration layering",
                "Protective styling that preserves edges"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-white/80">
                  <div className="bg-vibrant-gradient rounded-full p-1">
                    <Star className="text-white fill-current w-4 h-4" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button variant="primary" size="lg" asChild>
                <a href={salonData.bookingUrl} target="_blank" rel="noopener noreferrer">
                  Join The Hair Journey
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Section (Coming Soon) */}
      <section id="blog" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/30 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div {...fadeInUp}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-bold text-[10px] uppercase tracking-widest mb-6">
              Educational Content
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-black mb-8">
              The <span className="text-secondary italic">Haircare</span> Blog
            </h2>

            <div className="max-w-3xl mx-auto bg-dark/40 backdrop-blur-xl border border-white/10 rounded-[40px] p-12 relative overflow-hidden group">
              <div className="absolute inset-0 bg-vibrant-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Scissors className="text-primary w-10 h-10 animate-pulse" />
                </div>
                <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tighter">Coming Soon</h3>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  We're curating exclusive natural hair care guides, product reviews, and growth secrets just for you. Get ready to elevate your hair game.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button variant="outline" className="rounded-full px-8">Notify Me</Button>
                  <span className="text-white/40 text-sm italic">Stay tuned for the launch!</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location & Reviews */}
      <section id="reviews" className="py-24 px-6 bg-surface relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-display font-black mb-8">What Our <span className="text-accent">Vibe</span> Says</h2>
            <div className="space-y-6">
              {salonData.reviews.map((review) => (
                <div key={review.id} className="bg-dark/40 p-10 rounded-[32px] border border-white/5">
                  <div className="flex text-secondary mb-4 gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-xl font-medium leading-relaxed mb-6 italic">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-vibrant-gradient flex items-center justify-center font-bold">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold">{review.author}</div>
                      <div className="text-xs text-white/40 uppercase tracking-widest">Verified Queen</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="location">
            <h2 className="text-4xl font-display font-black mb-8">Visit The <span className="text-primary tracking-tighter">Sanctuary</span></h2>
            <div className="bg-dark p-8 rounded-[40px] border border-white/10 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0 mt-1" />
                <p className="text-lg text-white/70">{salonData.address}</p>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-secondary shrink-0 mt-1" />
                <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
                  {Object.entries(salonData.hours).map(([day, time]) => (
                    <React.Fragment key={day}>
                      <span className="capitalize text-white/40">{day}</span>
                      <span className="font-medium">{time}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-white/10">
                <Button variant="outline" className="w-full">Get Directions on Maps</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 bg-white">
                <Image
                  src="/logo.png"
                  alt="The Haircaretakers Logo"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <span className="font-display font-black text-2xl tracking-tighter uppercase">
                {salonData.name.split(" ").slice(0, 2).join("")}
              </span>
            </div>
            <p className="text-white/40 text-lg max-w-sm mb-8 leading-relaxed">
              We care for your roots because we believe your hair is your crown. Join our community of healthy naturalistas.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 text-white/60">
                <Phone size={18} className="text-primary" />
                <a href={`tel:${salonData.phone}`} className="hover:text-white transition-colors">{salonData.phone}</a>
              </div>
              <div className="flex items-center gap-4 text-white/60">
                <Heart size={18} className="text-primary" />
                <a href={`mailto:${salonData.email}`} className="hover:text-white transition-colors">{salonData.email}</a>
              </div>
            </div>
            <div className="flex gap-4">
              <a href={salonData.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href={salonData.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={salonData.social.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.01 1.62 4.14.94 1.14 2.26 1.88 3.65 2.1a10.363 10.363 0 01.03 2.58 7.395 7.395 0 01-5.18-1.78l-.05 7c.02 1.34-.33 2.67-1.01 3.82a7.35 7.35 0 01-4.7 3.5c-1.25.33-2.58.33-3.83 0A7.34 7.34 0 011.66 17.5a7.37 7.37 0 01-1.02-3.83c0-1.42.4-2.81 1.15-4.01a7.34 7.34 0 014.77-3.41c.01 1.41-.01 2.82 0 4.22-.53.11-1.04.36-1.47.7-.75.61-1.18 1.55-1.17 2.52a3.13 3.13 0 003.5 3.09h.1c.96-.06 1.86-.6 2.39-1.41.44-.73.63-1.6.54-2.45l.04-12.9z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Quick Links</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-primary transition-colors">Our Approach</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Price List</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Book Now</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Product Lines</h4>
            <ul className="space-y-4 text-white/50">
              {salonData.storeCategories.map(cat => (
                <li key={cat}><a href="#" className="hover:text-primary transition-colors">{cat}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Visit Us</h4>
            <ul className="space-y-4 text-white/50">
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-1 shrink-0" /> {salonData.address}</li>
              <li className="flex items-center gap-3"><Clock size={16} className="shrink-0" /> Mon - Sat: 9:00 - 19:00</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-sm">
          <p>© 2026 {salonData.name}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
