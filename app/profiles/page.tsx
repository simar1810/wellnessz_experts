"use client";

import React from "react";
import TrainerCard from "../components/TrainerCard";
import Link from "next/link";

// Mock Data
const trainers = [
    { id: 1, name: "Elevatte Fitness Studio", location: "Mumbai, India", image: "/Hero.png", studioName: "Elevatte Fitness Studio" },
    { id: 2, name: "Priyanka V", location: "Bangalore, India", image: "/Hero.png" },
    { id: 3, name: "Tasleem Mohammed", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 4, name: "Elevatte Fitness Studio", location: "Mumbai, India", image: "/Hero.png", studioName: "Elevatte Fitness Studio" },
    { id: 5, name: "Priyanka V", location: "Bangalore, India", image: "/Hero.png" },
    { id: 6, name: "Tasleem Mohammed", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 7, name: "Paul Brar", location: "India", image: "/Hero.png" },
    { id: 8, name: "Abs Factory", location: "Bhubaneswar, India", image: "/Hero.png", studioName: "The AbsFactory" },
    { id: 9, name: "Bharat Raj", location: "Kanathur Reddykuppam, India", image: "/Hero.png" },
    { id: 10, name: "Paul Brar", location: "India", image: "/Hero.png" },
    { id: 11, name: "Abs Factory", location: "Bhubaneswar, India", image: "/Hero.png", studioName: "The AbsFactory" },
    { id: 12, name: "Bharat Raj", location: "Kanathur Reddykuppam, India", image: "/Hero.png" },
    { id: 13, name: "Srikanth Reddy", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 14, name: "Purnima Mandava", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 15, name: "Pooja Wow", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 16, name: "Srikanth Reddy", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 17, name: "Purnima Mandava", location: "Hyderabad, India", image: "/Hero.png" },
    { id: 18, name: "Pooja Wow", location: "Hyderabad, India", image: "/Hero.png" },
];

export default function Profiles() {
    return (
        <div className="bg-[#E5E5E5] min-h-screen font-poppins">
            {/* Search Header */}
            <div className="bg-black text-white p-4">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Logo/Brand Area Spacer (if needed, or just part of navbar) - Design shows text "Body [headerSpacer]"? 
                        Assuming this bar is below the main navbar. */}
                    <div className="hidden md:block text-gray-500 text-sm">
                        {/* Body [headerSpacer] */}
                    </div>

                    {/* Search Inputs */}
                    <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto items-center">
                        <div className="flex items-center bg-[#1A1A1A] rounded overflow-hidden border border-[#333]">
                            <span className="px-3 text-sm font-bold text-white">Find</span>
                            <input
                                type="text"
                                placeholder="Popular Trainers"
                                className="bg-transparent text-gray-400 p-2 text-sm focus:outline-none w-40"
                            />
                        </div>
                        <div className="flex items-center bg-[#1A1A1A] rounded overflow-hidden border border-[#333]">
                            <span className="px-3 text-sm font-bold text-white">Near:</span>
                            <input
                                type="text"
                                placeholder="Current Location"
                                className="bg-transparent text-gray-400 p-2 text-sm focus:outline-none w-40"
                            />
                        </div>

                        <button className="bg-[#67BC2A] hover:bg-lime-600 text-white font-bold py-2 px-6 rounded text-sm uppercase transition-colors w-full md:w-auto">
                            Search
                        </button>
                        <button className="bg-transparent border border-white text-white font-bold py-2 px-6 rounded text-sm uppercase hover:bg-white hover:text-black transition-colors w-full md:w-auto">
                            Get Listed
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Grid Content */}
            <main className="container mx-auto py-12 px-4">
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {trainers.map((trainer) => (
                        <Link key={trainer.id} href={`/profiles/${trainer.id}`}>
                            <TrainerCard
                                name={trainer.name}
                                location={trainer.location}
                                image={trainer.image}
                                studioName={trainer.studioName}
                            />
                        </Link>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="flex justify-center mt-16">
                    <button className="border border-gray-400 text-gray-600 hover:border-black hover:text-black font-medium py-3 px-8 rounded transition-colors text-sm uppercase bg-transparent">
                        Load More Trainers
                    </button>
                </div>
            </main>
        </div>
    );
}
