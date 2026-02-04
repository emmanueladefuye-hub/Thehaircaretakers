"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

import Image from "next/image";

interface ServiceCardProps {
    title: string;
    description: string;
    price: string;
    image: string;
    className?: string;
}

export const ServiceCard = ({ title, description, price, image, className }: ServiceCardProps) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={cn(
                "group relative h-[400px] rounded-[32px] overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500",
                className
            )}
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 h-full flex flex-col items-start justify-end">
                <div className="bg-primary/20 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center text-primary mb-4 transform -translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Check size={20} />
                </div>
                <h3 className="text-2xl font-display font-black text-white mb-2 leading-tight">
                    {title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 opacity-100 lg:opacity-0 translate-y-0 lg:translate-y-4 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {description}
                </p>
                <div className="w-full flex items-center justify-between border-t border-white/10 pt-4 transform translate-y-0 lg:translate-y-4 opacity-100 lg:opacity-0 transition-all duration-700 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Price Range</span>
                    <span className="text-secondary font-display font-black text-lg">{price}</span>
                </div>
            </div>
        </motion.div>
    );
};
