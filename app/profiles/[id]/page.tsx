"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";

// Mock Data (duplicated for demo purposes, ideally moved to a shared file)
const trainers = [
    { id: 1, name: "Elevatte Fitness Studio", location: "Mumbai, India", image: "/Hero.png", studioName: "Elevatte Fitness Studio", services: ["Gym", "Personal Training"] },
    { id: 2, name: "Priyanka V", location: "Bangalore, India", image: "/Hero.png", services: ["Personal Training", "Yoga", "Nutrition"] },
    { id: 3, name: "Tasleem Mohammed", location: "Hyderabad, India", image: "/Hero.png", services: ["Bodybuilding", "Weight Loss"] },
    { id: 4, name: "Elevatte Fitness Studio", location: "Mumbai, India", image: "/Hero.png", studioName: "Elevatte Fitness Studio", services: ["Gym", "Crossfit"] },
    { id: 5, name: "Priyanka V", location: "Bangalore, India", image: "/Hero.png", services: ["Pilates", "Rehab"] },
    { id: 6, name: "Tasleem Mohammed", location: "Hyderabad, India", image: "/Hero.png", services: ["Strength Training", "Cardio"] },
    { id: 7, name: "Paul Brar", location: "India", image: "/Hero.png", services: ["Online Coaching"] },
    { id: 8, name: "Abs Factory", location: "Bhubaneswar, India", image: "/Hero.png", studioName: "The AbsFactory", services: ["Group Classes"] },
    { id: 9, name: "Bharat Raj", location: "Kanathur Reddykuppam, India", image: "/Hero.png", services: ["Private Personal Training", "Online Personal Training"] },
    { id: 10, name: "Paul Brar", location: "India", image: "/Hero.png", services: ["Consultation"] },
    { id: 11, name: "Abs Factory", location: "Bhubaneswar, India", image: "/Hero.png", studioName: "The AbsFactory", services: ["HIIT"] },
    { id: 12, name: "Bharat Raj", location: "Kanathur Reddykuppam, India", image: "/Hero.png", services: ["Athletic Performance"] },
    { id: 13, name: "Srikanth Reddy", location: "Hyderabad, India", image: "/Hero.png", services: ["Functional Training"] },
    { id: 14, name: "Purnima Mandava", location: "Hyderabad, India", image: "/Hero.png", services: ["Diet Planning"] },
    { id: 15, name: "Pooja Wow", location: "Hyderabad, India", image: "/Hero.png", services: ["Zumba"] },
    { id: 16, name: "Srikanth Reddy", location: "Hyderabad, India", image: "/Hero.png", services: ["Boxing"] },
    { id: 17, name: "Purnima Mandava", location: "Hyderabad, India", image: "/Hero.png", services: ["Postnatal Fitness"] },
    { id: 18, name: "Pooja Wow", location: "Hyderabad, India", image: "/Hero.png", services: ["Dance Fitness"] },
];

export default function ProfileDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const trainer = trainers.find(t => t.id === Number(id));

    if (!trainer) {
        return <div className="p-10 text-center text-white">Trainer not found</div>;
    }

    // Extended mock data for the demo view
    const extendedTrainerByData = {
        ...trainer,
        roles: ["Celebrity Lifestyle Coach", "IFBB Pro", "International Mens Physique Athlete"],
        trainerAt: "BRATZLIFE FITNESS By Bharat Raj",
        socials: { instagram: "#" },
        certifications: [],
        locations: [trainer.location.split(",")[0], trainer.location.split(",")[1]?.trim() || "India"]
    };

    return (
        <div className="font-poppins">
            {/* Search Header (Reused from Profiles Listing) */}
            <div className="bg-black text-white p-4">
                <div className="mx-auto flex flex-col md:flex-row items-center justify-end gap-4 px-10">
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

            {/* Profile Header Section */}
            <div className="bg-[#E5E5E5] py-12 px-24">
                <div className="mx-auto px-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    {/* Circular Image */}
                    <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden relative flex-shrink-0 shadow-xl">
                        <Image
                            src={trainer.image}
                            alt={trainer.name}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Profile Info */}
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl md:text-[28px] font-bold mb-4 text-black">{trainer.name}</h1>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[14px] font-medium text-gray-700">
                            <span className="text-gray-400 font-bold uppercase tracking-wide">SERVICES:</span>
                            {trainer.services?.map((service, index) => (
                                <React.Fragment key={index}>
                                    <span className="whitespace-nowrap">{service}</span>
                                    {index < (trainer.services?.length || 0) - 1 && (
                                        <span className="text-gray-400">|</span>
                                    )}
                                </React.Fragment>
                            ))}
                            <Link href="#" className="text-[#6EA8B8] font-semibold hover:underline ml-2">See all</Link>
                        </div>
                    </div>
                </div>
            </div>



            {/* Products Section */}
            <div className=" pb-12 px-24 pt-10 bg-white">
                <h2 className="text-3xl font-bold mb-6 text-black">Products</h2>

                <div className="bg-[#F0F0F0] rounded-xl p-12 flex flex-col items-center justify-center min-h-[300px]">
                    {/* Empty State Card Placeholders */}
                    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm mb-6 opacity-40 max-w-sm w-full">
                        <div className="w-20 h-20 bg-gray-200 rounded-md flex-shrink-0"></div>
                        <div className="flex flex-col gap-2 w-full">
                            <div className="w-3/4 h-3 bg-gray-200 rounded-full"></div>
                            <div className="w-1/2 h-2 bg-gray-200 rounded-full"></div>
                            <div className="w-1/3 h-2 bg-gray-200 rounded-full"></div>
                        </div>
                    </div>

                    <p className="text-gray-900 font-medium text-sm">
                        This user has not added any products yet.
                    </p>
                </div>
            </div>
            {/* About Section */}
            <div className="py-32 px-24 bg-[#E5E5E5]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Bio */}
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-black">About {trainer.name.split(" ")[0]}</h2>
                        <div className="text-gray-800 text-lg mb-8 space-y-2">
                            {extendedTrainerByData.roles.map((role, i) => (
                                <p key={i}>- {role}</p>
                            ))}
                        </div>

                        <div className="mb-8">
                            <span className="font-bold text-gray-400 uppercase text-sm tracking-wide">TRAINER AT: </span>
                            <Link href="#" className="text-[#6EA8B8] font-semibold hover:underline">
                                {extendedTrainerByData.trainerAt}
                            </Link>
                        </div>

                        <div className="flex gap-4">
                            {/* Instagram Icon */}
                            <a href={extendedTrainerByData.socials.instagram} className="bg-white p-3 rounded-full shadow-sm hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-center w-12 h-12">
                                <svg viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5 text-gray-700">
                                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.9 0-184.9zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="space-y-8">
                        {/* Certifications */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">CERTIFICATIONS</h3>
                            <p className="text-gray-800 text-sm">This user has not added any certifications yet.</p>
                        </div>

                        {/* Services */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">SERVICES</h3>
                            <div className="flex flex-wrap gap-3">
                                {extendedTrainerByData.services?.map((service, index) => (
                                    <span key={index} className="bg-[#DDEEF3] text-black px-4 py-2 rounded-full text-xs font-bold shadow-sm">
                                        {service}
                                    </span>
                                ))}
                                <button className="bg-white border border-gray-200 text-black px-4 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-gray-50 transition-colors">
                                    See all
                                </button>
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">LOCATION</h3>
                            <p className="text-xl font-medium text-black">
                                <span className="font-bold">{extendedTrainerByData.locations[0]}</span>
                                {extendedTrainerByData.locations[1] && <span className="font-light"> | {extendedTrainerByData.locations[1]}</span>}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Photos Section */}
            <div className="py-12 px-32">
                <h2 className="text-3xl font-bold mb-6 text-black">Photos</h2>

                <div className="flex flex-wrap gap-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="relative w-[270px] h-[270px] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer group">
                            <Image
                                src="/Hero.png"
                                alt={`Gallery Photo ${item}`}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Posts Section */}
            <div className="mx-auto py-12 px-24 bg-[#E5E5E5]">
                <h2 className="text-3xl font-bold mb-6 text-black">{trainer.name.split(" ")[0]}&apos;s Posts</h2>

                <p className="text-gray-800 text-sm">
                    This user has not uploaded any posts yet.
                </p>
            </div>
        </div>
    );
}
