"use client";

import { useState, useEffect } from "react";
import { salonData } from "@/data/salon";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "#services" },
        { name: "Blog", href: "#blog" },
        { name: "Gallery", href: "#gallery" },
        { name: "Reviews", href: "#reviews" },
        { name: "Location", href: "#location" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                isScrolled ? "bg-dark/80 backdrop-blur-md py-3 shadow-lg" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 bg-white">
                        <Image
                            src="/logo.png"
                            alt="The Haircaretakers Logo"
                            width={48}
                            height={48}
                            className="object-cover"
                        />
                    </div>
                    <span className="font-display font-black text-xl tracking-tighter hidden md:block uppercase">
                        HAIRCARE<span className="text-primary">TAKERS</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button variant="primary" size="sm" asChild>
                        <a href={salonData.bookingUrl} target="_blank" rel="noopener noreferrer">
                            Book Now
                        </a>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-foreground"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-dark border-t border-white/10 p-6 flex flex-col gap-4 md:hidden">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button variant="primary" className="w-full" asChild>
                        <a href={salonData.bookingUrl} target="_blank" rel="noopener noreferrer">
                            Book Now
                        </a>
                    </Button>
                </div>
            )}
        </nav>
    );
};
