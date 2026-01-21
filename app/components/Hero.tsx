'use client'
import React, { useEffect } from 'react';


import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Hero() {
    const router = useRouter();


    return (
        <>
            <div className="flex flex-col md:flex-row w-full min-h-[600px] bg-black text-white">
                {/* Left Column: Image & Overlays */}
                <div className="w-full md:w-1/2 relative bg-gray-200 min-h-[400px] md:min-h-full">
                    {/* Main Image */}
                    <Image
                        src="/Hero.png"
                        alt="Hero Image"
                        fill
                        className="object-cover"
                        priority
                    />

                </div>


                <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-[#67BC2A]">
                        The best online <br />
                        <span className="text-[#67BC2A]">marketplace to</span> <br />
                        <span className="text-[#67BC2A]">connect coaches and </span><br />
                        <span className='text-[#67BC2A]'>clients</span>
                    </h1>

                    <p className="text-white md:text-lg text-md mb-8 max-w-lg leading-relaxed">
                        For individuals looking to improve your fitness, browse our network of 400,000+ coaches, plus pre-made programs for download—all of which can help you achieve your fitness goals and live your healthiest life.
                    </p>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <button className="bg-[#67BC2A] hover:bg-lime-600 text-black text-lg font-bold p-5 px-8 rounded-md transition-colors" onClick={() => router.push('/profiles')}>
                            Find a trainer
                        </button>
                        <button className="bg-transparent border border-[#67BC2A] text-[#67BC2A] text-lg font-bold p-5 px-8 rounded-md transition-colors">
                            Get more clients
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gray-200 py-16 px-6">
                <div className="mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-14 text-black">Join the movement</h2>
                    <div className='flex mx-auto item-center justify-center'>
                        <div className="flex flex-col md:flex-row md:gap-24 gap-8 items-center">
                            {/* Stat Card 1 */}
                            <div className="bg-black text-white p-10 rounded-3xl flex flex-col items-center justify-center h-[256px] w-[256px]">
                                <span className="text-6xl font-extrabold text-[#67BC2A] mb-2">1.6M+</span>
                                <p className="font-semibold text-center">
                                    clients using Wellnessz
                                </p>
                            </div>
                            {/* Stat Card 2 */}
                            <div className="bg-black text-white p-10 rounded-3xl flex flex-col items-center justify-center h-[256px] w-[256px]">
                                <span className="text-6xl font-extrabold text-[#67BC2A] mb-2">1.4M+</span>
                                <p className="font-semibold text-center">
                                    programs sold through Wellnessz
                                </p>
                            </div>
                            {/* Stat Card 3 */}
                            <div className="bg-black text-white p-10 rounded-3xl flex flex-col items-center justify-center h-[256px] w-[256px]">
                                <span className="text-6xl font-extrabold text-[#67BC2A] mb-2">400K+</span>
                                <p className="font-semibold text-center">
                                    coaches using Wellnessz
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
