"use client";

import React, { useRef } from "react";
import Image from "next/image";

interface Trainer {
    id: number;
    name: string;
    speciality: string;
    image: string; // Using placeholder for now or a generic one
}

const trainers: Trainer[] = [
    { id: 1, name: "SHANE WHITTLE", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 2, name: "BATCHULUUN ZULKHUU", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 3, name: "IMMIE CROSS", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 4, name: "SEAN CRUZ", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 5, name: "JESS H", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 6, name: "GREG LUTTON", speciality: "Private Personal Training", image: "/Hero.png" },
    { id: 7, name: "JOE JERVEY", speciality: "Private Personal Training", image: "/Hero.png" },
];

export default function TrainersNearYou() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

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

    return (
        <section
            className="relative py-16 px-4 md:px-32 font-poppins bg-gray-100" // Fallback color
            style={{
                backgroundImage: "url('/overlay.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Content Container */}
            <div className="mx-auto ">
                <div className="flex justify-between items-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-black">
                        Trainers near you
                    </h2>
                    <div className="flex space-x-4">
                        <button onClick={scrollLeft} className="text-[#67BC2A] text-3xl hover:text-lime-600 transition">
                            ←
                        </button>
                        <button onClick={scrollRight} className="text-[#67BC2A] text-3xl hover:text-lime-600 transition">
                            →
                        </button>
                    </div>
                </div>

                {/* Trainers List - Scrollable on mobile, flex on desktop */}
                <div ref={scrollContainerRef} className="flex overflow-x-auto md:gap-8 gap-2 pb-8 md:justify-between scrollbar-hide snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {trainers.map((trainer) => (
                        <div key={trainer.id} className="flex flex-col items-center min-w-[160px] snap-center">
                            {/* Avatar */}
                            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-[#67BC2A] mb-6">
                                <Image
                                    src={trainer.image}
                                    alt={trainer.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Name */}
                            <h3 className="text-[#6E7073] font-extrabold text-center uppercase text-lg md:text-xl mb-1 tracking-wider">
                                {trainer.name}
                            </h3>

                            {/* Speciality */}
                            <p className="text-black text-xs text-center max-w-[120px] leading-tight">
                                {trainer.speciality}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Browse Button */}
                <div className="flex justify-center">
                    <button className="bg-[#67BC2A] hover:bg-lime-600 text-black font-bold py-4 px-12 rounded-md shadow-lg transition-colors text-lg">
                        Browse trainers
                    </button>
                </div>
            </div>
        </section>
    );
}
