"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface DeviceFrameProps {
    children: React.ReactNode;
    type?: "iphone" | "android";
    className?: string;
}

export const DeviceFrame = ({ children, type = "iphone", className }: DeviceFrameProps) => {
    return (
        <div className={cn("relative mx-auto transition-all duration-500 ease-in-out", className)}>
            {/* Device Outer Frame */}
            <div
                className={cn(
                    "relative border-[8px] border-dark-lighter shadow-2xl overflow-hidden bg-dark",
                    type === "iphone" ? "rounded-[3rem] w-[375px] h-[812px]" : "rounded-[2rem] w-[360px] h-[800px]"
                )}
            >
                {/* Status Bar / Notch Area */}
                <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-center z-50 pointer-events-none">
                    {type === "iphone" ? (
                        <div className="w-32 h-6 bg-dark rounded-b-2xl mt-1 flex items-center justify-center">
                            <div className="w-10 h-1 bg-white/20 rounded-full" />
                        </div>
                    ) : (
                        <div className="absolute top-2 right-4 flex gap-2">
                            <div className="w-3 h-3 rounded-full border border-white/20" />
                            <div className="w-3 h-3 rounded-full border border-white/20" />
                        </div>
                    )}
                </div>

                {/* Screen Container */}
                <div className="w-full h-full overflow-hidden bg-white">
                    {children}
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-1 inset-x-0 h-1 flex justify-center pointer-events-none">
                    <div className={cn(
                        "h-1 bg-white/30 rounded-full",
                        type === "iphone" ? "w-1/3" : "w-1/4"
                    )} />
                </div>
            </div>

            {/* Glossy Reflextion Overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-[3rem] border border-white/10 opacity-50" />
        </div>
    );
};
