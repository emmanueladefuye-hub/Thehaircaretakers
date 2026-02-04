"use client";

import React from "react";
import Link from "next/link";
import { Smartphone } from "lucide-react";
import { usePathname } from "next/navigation";

export function DevToggle() {
    const pathname = usePathname();

    // Only show in development and not on the preview page itself
    if (process.env.NODE_ENV !== "development" || pathname?.startsWith("/preview")) {
        return null;
    }

    return (
        <Link
            href="/preview"
            className="fixed bottom-6 left-6 z-[9999] flex items-center gap-3 bg-primary text-white px-5 py-3 rounded-full font-bold shadow-2xl hover:scale-105 hover:bg-primary/90 transition-all duration-300 group"
        >
            <div className="bg-white/20 p-1.5 rounded-full group-hover:rotate-12 transition-transform">
                <Smartphone size={18} />
            </div>
            <span className="text-xs uppercase tracking-widest leading-none">Open Device Lab</span>
        </Link>
    );
}
