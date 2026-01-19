"use client";

import React from "react";
import Image from "next/image";

export default function Sponsors() {
    return (
        <section className="bg-[#E2E5E4] md:py-12 py-4 px-4 font-poppins">
            <div className="flex flex-col items-center justify-center">
                <h3 className="text-xl md:text-4xl font-light text-gray-800 md:mb-8 mb-2 tracking-wide">
                    As Seen In
                </h3>

                <div className="relative w-full max-w-4xl h-16 md:h-44">
                    <Image
                        src="/sponser.png"
                        alt="As Seen In - Fitness, Shape, The Huffington Post, Yahoo! Tech, InStyle"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
        </section>
    );
}
