"use client";

import React from "react";
import Image from "next/image";

interface Article {
    id: number;
    title: string;
    description: string;
    author: string;
    date: string;
    image: string;
    featured?: boolean;
}

const articles: Article[] = [
    {
        id: 1,
        title: "Herbs and Nutrition for Women's Vitality",
        description: "In our fast-paced world, many women find themselves running on empty, reaching for quick fixes...",
        author: "Taffy Chinyanga",
        date: "3 Oct 2025", // Future date as per design reference
        image: "/Hero.png", // Placeholder
        featured: true,
    },
    {
        id: 2,
        title: "Herbs and Nutrition for Women's Vitality",
        description: "In our fast-paced world...",
        author: "Taffy Chinyanga",
        date: "3 Oct 2025",
        image: "/Hero.png", // Placeholder
    },
    {
        id: 3,
        title: "Herbs and Nutrition for Women's Vitality",
        description: "In our fast-paced world...",
        author: "Taffy Chinyanga",
        date: "3 Oct 2025",
        image: "/Hero.png", // Placeholder
    },
    {
        id: 4,
        title: "Herbs and Nutrition for Women's Vitality",
        description: "In our fast-paced world...",
        author: "Taffy Chinyanga",
        date: "3 Oct 2025",
        image: "/Hero.png", // Placeholder
    },
];

export default function LatestArticles() {
    const featuredArticle = articles.find(a => a.featured);
    const recentArticles = articles.filter(a => !a.featured).slice(0, 3);

    return (
        <section className="bg-[#67BC2A] py-16 px-4 md:px-32 font-poppins text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl md:text-5xl font-bold">
                    Latest Articles
                </h2>
                <button className="bg-white text-[#67BC2A] font-bold py-3 md:px-8 px-2 rounded-md shadow-md hover:bg-gray-100 transition-colors">
                    Browse All
                </button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-auto lg:h-[500px]">
                {/* Featured Article (Left) */}
                {featuredArticle && (
                    <div className="relative rounded-3xl overflow-hidden h-full min-h-[217px] border border-transparent hover:border-white/20 transition-all cursor-pointer group shadow-xl col-span-3">
                        {/* Background Image */}
                        <Image
                            src={featuredArticle.image}
                            alt={featuredArticle.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500 h-[458px]"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 md:p-8 p-2 w-full">
                            <p className="text-sm font-semibold md:mb-2 opacity-90">{featuredArticle.date}</p>
                            <h3 className="text-lg md:text-4xl font-bold md:mb-4 leading-tight text-[#67BC2A]">
                                {featuredArticle.title}
                            </h3>
                            <p className="text-xs md:text-base opacity-90 md:mb-6 line-clamp-2 md:line-clamp-none">
                                {featuredArticle.description}
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="md:w-10 w-6 md:h-10 h-6 rounded-full bg-gray-300 relative overflow-hidden border-2 border-white">
                                    <Image src="/Hero.png" alt={featuredArticle.author} fill className="object-cover" />
                                </div>
                                <span className="md:text-sm text-xs font-semibold">{featuredArticle.author}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Recent Articles List (Right) */}
                <div className="flex flex-col gap-4 h-full">
                    {recentArticles.map((article) => (
                        <div key={article.id} className="relative flex-1 rounded-2xl overflow-hidden bg-black/20 hover:bg-black/30 transition-colors cursor-pointer group flex">
                            {/* Background Image (Covering the whole card with overlay?) --> The design looks like small cards with backgrounds. */}
                            {/* Actually design shows horizontal cards or just stacked small cards with bg image. Let's make them have bg image too. */}
                            <div className="absolute inset-0">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
                            </div>

                            <div className="relative z-10 p-2 flex flex-col justify-end h-full">
                                <p className="text-xs font-bold mb-1 opacity-80">{article.date}</p>
                                <h4 className="text-sm font-bold leading-tight mb-2 line-clamp-2 text-[#67BC2A]">
                                    {article.title}
                                </h4>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-gray-300 relative overflow-hidden border border-white">
                                        <Image src="/Hero.png" alt={article.author} fill className="object-cover" />
                                    </div>
                                    <span className="text-xs">{article.author}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
