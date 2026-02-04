"use client";

import React, { useState, useEffect } from "react";
import { DeviceFrame } from "@/components/dev/DeviceFrame";
import { Button } from "@/components/ui/Button";
import { Smartphone, Monitor, RotateCcw, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PreviewPage() {
    const [device, setDevice] = useState<"iphone" | "android">("iphone");
    const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) return null;

    return (
        <div className="min-h-screen bg-neutral-900 text-white font-sans selection:bg-primary/30">
            {/* Dev Lab Header */}
            <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-black/50 backdrop-blur-md sticky top-0 z-[100]">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="font-bold text-sm uppercase tracking-tighter">Exit Lab</span>
                    </Link>
                    <div className="h-6 w-px bg-white/10" />
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <h1 className="font-display font-black text-xl uppercase tracking-tighter">
                            Mobile Device <span className="text-secondary">Lab</span>
                        </h1>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/10">
                    <button
                        onClick={() => setDevice("iphone")}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${device === "iphone" ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"}`}
                    >
                        <Smartphone size={14} /> iPhone 15
                    </button>
                    <button
                        onClick={() => setDevice("android")}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${device === "android" ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"}`}
                    >
                        <Smartphone size={14} /> Pixel 8
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" onClick={() => window.location.reload()} className="gap-2 text-[10px] h-8 px-3">
                        <RotateCcw size={12} /> Reload Frame
                    </Button>
                </div>
            </header>

            {/* Lab Workspace */}
            <div className="flex-1 flex items-center justify-center p-12 overflow-auto bg-[radial-gradient(circle_at_center,_var(--color-neutral-800)_0%,_var(--color-neutral-950)_100%)]">
                <div className="relative">
                    {/* Label */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/20 whitespace-nowrap">
                        Simulating {device === "iphone" ? "iPhone 15 Pro" : "Google Pixel 8"} • {orientation}
                    </div>

                    <DeviceFrame type={device} className="shadow-[0_0_100px_rgba(var(--color-primary-rgb),0.1)]">
                        <iframe
                            src="/"
                            className="w-full h-full border-none"
                            title="App Preview"
                        />
                    </DeviceFrame>
                </div>
            </div>

            {/* Footer Info */}
            <footer className="h-10 border-t border-white/5 bg-black flex items-center justify-center px-6 text-[10px] text-white/30 uppercase tracking-widest font-bold">
                The Haircaretakers • Visual Debugging Tool v1.0
            </footer>
        </div>
    );
}
