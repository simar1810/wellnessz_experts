"use client";

import React from "react";

export default function Footer() {
    return (
        <footer className="bg-black text-white py-16 px-4 md:px-32 font-poppins text-sm">
            <div className="flex flex-col lg:flex-row justify-between gap-12 mb-16">
                {/* Column 1: Mobile App */}
                <div className="flex-1">
                    <h4 className="text-[#898989] mb-6 text-lg">Need the Mobile App?</h4>
                    <div className="flex flex-col gap-4">
                        <button className="border border-[#444] rounded-md px-4 py-2 flex items-center gap-3 w-48 hover:bg-gray-900 transition-colors group">
                            <svg viewBox="0 0 384 512" fill="currentColor" className="w-8 h-8 text-white group-hover:text-gray-200">
                                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z" />
                            </svg>
                            <div className="text-left">
                                <div className="text-[10px] leading-tight text-[#898989]">Download on the</div>
                                <div className="text-lg font-bold leading-tight">App Store</div>
                            </div>
                        </button>
                        <button className="border border-[#444] rounded-md px-4 py-2 flex items-center gap-3 w-48 hover:bg-gray-900 transition-colors group">
                            <svg viewBox="0 0 512 512" fill="currentColor" className="w-7 h-7 text-white group-hover:text-gray-200">
                                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                            </svg>
                            <div className="text-left">
                                <div className="text-[10px] leading-tight uppercase text-[#898989]">Get it on</div>
                                <div className="text-lg font-bold leading-tight">Google Play</div>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Column 2: Cities */}
                <div className="flex-[2] grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4 text-[#898989]">
                    <a href="#" className="hover:text-white transition-colors">Atlanta</a>
                    <a href="#" className="hover:text-white transition-colors">Chicago</a>
                    <a href="#" className="hover:text-white transition-colors">London</a>
                    <a href="#" className="hover:text-white transition-colors">San Francisco</a>

                    <a href="#" className="hover:text-white transition-colors">Auckland</a>
                    <a href="#" className="hover:text-white transition-colors">Dallas</a>
                    <a href="#" className="hover:text-white transition-colors">Los Angeles</a>
                    <a href="#" className="hover:text-white transition-colors">Seattle</a>

                    <a href="#" className="hover:text-white transition-colors">Austin</a>
                    <a href="#" className="hover:text-white transition-colors">Denver</a>
                    <a href="#" className="hover:text-white transition-colors">Manchester</a>
                    <a href="#" className="hover:text-white transition-colors">Sydney</a>

                    <a href="#" className="hover:text-white transition-colors">Boston</a>
                    <a href="#" className="hover:text-white transition-colors">Dublin</a>
                    <a href="#" className="hover:text-white transition-colors">Miami</a>
                    <a href="#" className="hover:text-white transition-colors">Toronto</a>

                    <a href="#" className="hover:text-white transition-colors">Brisbane</a>
                    <a href="#" className="hover:text-white transition-colors">Houston</a>
                    <a href="#" className="hover:text-white transition-colors">New York</a>
                    <a href="#" className="hover:text-white transition-colors">Vancouver</a>

                    <a href="#" className="hover:text-white transition-colors">Calgary</a>
                    <a href="#" className="hover:text-white transition-colors">Las Vegas</a>
                    <a href="#" className="hover:text-white transition-colors">Orlando</a>
                    <a href="#" className="hover:text-white transition-colors">Washington DC</a>
                </div>

                {/* Column 3: Trainer CTA */}
                <div className="flex-1 flex flex-col items-start lg:items-center text-left lg:text-center">
                    <p className="text-[#898989] mb-6 max-w-[200px] leading-relaxed">
                        Are you a trainer and want to get more exposure by listing here?
                    </p>
                    <button className="border border-[#444] text-white px-8 py-3 uppercase tracking-wider text-xs font-bold hover:bg-white hover:text-black transition-colors">
                        Get Listed
                    </button>
                </div>
            </div>

            {/* Divider */}
            <hr className="border-[#222] mb-8" />

            {/* Bottom Row */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                {/* Social Icons */}
                <div className="flex gap-8">
                    {/* Facebook */}
                    <a href="#" className="text-white hover:text-gray-300 transition-colors">
                        <svg viewBox="0 0 320 512" fill="currentColor" className="w-5 h-5">
                            <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                        </svg>
                    </a>
                    {/* X (Twitter) */}
                    <a href="#" className="text-white hover:text-gray-300 transition-colors">
                        <svg viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5">
                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                        </svg>
                    </a>
                    {/* Instagram */}
                    <a href="#" className="text-white hover:text-gray-300 transition-colors">
                        <svg viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
                            <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.9 0-184.9zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                        </svg>
                    </a>
                </div>

                {/* Legal Links */}
                <div className="flex gap-6 text-[#898989] text-xs">
                    <a href="#" className="hover:text-white transition-colors">User Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Business Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                </div>
            </div>

            {/* Copyright */}
            <div className="text-center text-[#898989] text-[10px]">
                © 2012-2026 WellnessZ
            </div>
        </footer>
    );
}
