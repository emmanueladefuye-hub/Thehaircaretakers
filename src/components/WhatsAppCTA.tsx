"use client";

import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { salonData } from "@/data/salon";

interface WhatsAppCTAProps {
    variant?: "floating" | "inline";
    text?: string;
    className?: string;
}

export const WhatsAppCTA = ({
    variant = "floating",
    text = "Book on WhatsApp",
    className,
}: WhatsAppCTAProps) => {
    const whatsappUrl = `https://wa.me/${salonData.whatsapp}?text=${encodeURIComponent(
        "Hi Haircaretakers! I'd like to book an appointment for a natural hair treatment."
    )}`;

    if (variant === "floating") {
        return (
            <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={cn(
                    "fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center",
                    className
                )}
            >
                <MessageCircle size={28} />
            </motion.a>
        );
    }

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold hover:bg-[#20ba59] transition-colors shadow-lg",
                className
            )}
        >
            <MessageCircle size={20} />
            {text}
        </a>
    );
};
