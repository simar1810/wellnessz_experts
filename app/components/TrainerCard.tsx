"use client";

import React from "react";
import Image from "next/image";

interface TrainerCardProps {
    name: string;
    location: string;
    image: string;
    studioName?: string;
}

export default function TrainerCard({ name, location, image, studioName }: TrainerCardProps) {
    return (
        <div className="relative group cursor-pointer overflow-hidden shadow-lg md:h-[200px] h-[125px] w-full bg-gray-200">
            {/* Image */}
            <div className="absolute inset-0">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

            {/* Content Bottom */}
            <div className="absolute bottom-0 left-0 w-full md:p-2 p-1 text-white bg-black/50">
                <h3 className="md:text-sm text-[8px] font-bold leading-tight">
                    {name}
                </h3>
                <div className="flex items-center gap-1 mt-1">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-gray-400">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <p className="md:text-xs text-[6px] text-gray-300 truncate">{location}</p>
                </div>
            </div>
        </div>
    );
}
