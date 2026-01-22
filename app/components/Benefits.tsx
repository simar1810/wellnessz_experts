"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Benefits() {
    const router = useRouter();
    return (
        <section className="bg-white text-black font-poppins md:pt-22 pt-6">
            <h1 className="md:text-[42px] text-[24px] font-bold text-center">Where coaches and clients come together</h1>
           
            <div className="flex flex-col-reverse md:flex-row items-center md:py-16 py-6 px-4 md:px-32 gap-12">
                
                <div className="md:w-1/2 flex flex-col items-start text-left md:px-16">
                    <div className="border border-black px-4 py-2 rounded-md mb-6 inline-block">
                        <span className="font-semibold text-sm">Benefits for clients</span>
                    </div>
                    <h2 className="text-[24px] font-bold mb-6 leading-tight">
                        The fastest way to find a personal trainer and level up your fitness
                    </h2>
                    <p className="text-gray-600 text-[16px] mb-8 leading-relaxed">
                        Browse thousands of fitness professionals around the world. View their certifications, explore their specialities, check out their social media, and more. Purchase pre-made fitness and nutrition programs or sign-up for their services in seconds.
                    </p>
                    <button className="bg-[#67BC2A] hover:bg-lime-600 text-black font-bold py-4 px-12 rounded-md shadow-lg transition-colors text-lg"
                    onClick={() => router.push(`/profiles`)}>
                        Browse trainers
                    </button>
                </div>

               
                <div className="md:w-1/2 relative w-full h-[300px] md:h-[500px]">
                    <Image
                        src="/first.png"
                        alt="Benefits for clients"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>

            
            <div className="flex flex-col-reverse md:flex-row-reverse items-center py-16 px-4 md:px-32 gap-12 bg-white">
                
                <div className="md:w-1/2 flex flex-col items-start text-left md:px-16">
                    <div className="border border-black px-4 py-2 rounded-md mb-6 inline-block">
                        <span className="font-semibold text-sm">Benefits for coaches</span>
                    </div>

                    <h2 className="text-[24px]  font-bold mb-6 leading-tight">
                        Promote your business, acquire new clients, and sell your products and services
                    </h2>
                    <p className="text-gray-600 text-[16px] mb-4 leading-relaxed">
                        For existing coaches, think of Trainerize.me as an out-of-the-box website you can use to attract new clients! Promote your business, list your qualifications and experience, link to your social media accounts, and more.
                    </p>
                    <p className="text-gray-600 text-[16px] mb-8 leading-relaxed">
                        You can also sell products directly through your Trainerize.me profile page and establish yourself as a thought leader by writing and sharing articles on the Trainerize.me blog.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                        <button className="bg-[#67BC2A] hover:bg-lime-600 text-black font-bold py-4 px-8 rounded-md shadow-lg transition-colors text-lg whitespace-nowrap">
                            Learn more
                        </button>
                        <button className="bg-white border-2 border-black hover:bg-gray-100 text-black font-bold py-4 px-8 rounded-md transition-colors text-lg whitespace-nowrap">
                            Start your free trial
                        </button>
                    </div>
                </div>

                
                <div className="md:w-1/2 relative w-full h-[300px] md:h-[500px]">
                    <Image
                        src="/second.png"
                        alt="Benefits for coaches"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
        </section>
    );
}
