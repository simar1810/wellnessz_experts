"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import Image from "next/image";

interface Speciality {
    id: number;
    title: string;
    image: string;
}

const specialities: Speciality[] = [
    { id: 1, title: "POPULAR TRAINERS", image: "/Hero.png" },
    { id: 2, title: "ONLINE PERSONAL TRAINING", image: "/Hero.png" },
    { id: 3, title: "ONLINE GROUP BOOTCAMPS", image: "/Hero.png" },
    { id: 4, title: "YOGA", image: "/Hero.png" },
    { id: 5, title: "PRIVATE PERSONAL TRAINING", image: "/Hero.png" },
    { id: 6, title: "GROUP BOOTCAMP", image: "/Hero.png" },
    { id: 7, title: "PARTNER TRAINING", image: "/Hero.png" },
    { id: 8, title: "PILATES", image: "/Hero.png" },
    { id: 9, title: "BODYBUILDING", image: "/Hero.png" },
];

export default function TrainersBySpeciality() {
    const router = useRouter();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
            setScrollProgress(progress);
        }
    };

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
            return () => container.removeEventListener("scroll", handleScroll);
        }
    }, []);

    return (
        <section className="bg-black py-24 px-4 md:px-32 text-white font-poppins">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl md:text-5xl font-bold text-lime-500">
                    Trainers by speciality
                </h2>

                {/* Navigation Arrows */}
                <div className="flex space-x-4">
                    <button onClick={scrollLeft} className="text-lime-500 text-3xl hover:text-lime-400 transition">
                        ←
                    </button>
                    <button onClick={scrollRight} className="text-lime-500 text-3xl hover:text-lime-400 transition">
                        →
                    </button>
                </div>
            </div>

            {/* Grid Container */}
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto gap-4 md:gap-6 pb-8 snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                <div className="grid grid-rows-2 grid-flow-col gap-4 md:gap-6">
                    {specialities.map((item) => (
                        <div
                            key={item.id}
                            className="relative w-[40vw] h-[40vw] md:w-[300px] md:h-[270px] bg-gray-600 rounded-3xl overflow-hidden flex-shrink-0 snap-center group cursor-pointer"
                            onClick={() => router.push(`/profiles`)}
                        >
                            
                            <div className="absolute inset-0 bg-gray-500 group-hover:bg-gray-400 transition-colors duration-300">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                />
                            </div>

                           
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>

                      
                            <div className="absolute inset-0 flex items-center justify-center p-2 md:p-4">
                                <h3 className="text-sm md:text-2xl font-black text-center uppercase tracking-wide drop-shadow-lg text-white">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8 overflow-hidden h-2 bg-gray-700 rounded-full w-full max-w-full relative">
                <div
                    className="h-full bg-lime-500 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${Math.max(scrollProgress, 10)}%` }}
                ></div>
            </div>
        </section>
    );
}
