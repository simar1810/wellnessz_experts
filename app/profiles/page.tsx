"use client";

import React from "react";
import TrainerCard from "../components/TrainerCard";
import Link from "next/link";
// @ts-ignore
import { searchCoaches } from "../../services/api";
// @ts-ignore
import { getCoordinates } from "../../services/geocoding";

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
    const [searchTerm, setSearchTerm] = React.useState("");
    const [locationTerm, setLocationTerm] = React.useState("");
    const [radius, setRadius] = React.useState(50); // Default radius 50km
    const [allCoaches, setAllCoaches] = React.useState<any[]>([]);
    const [displayedCoaches, setDisplayedCoaches] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [lastCoordinates, setLastCoordinates] = React.useState<[number, number] | null>(null);
    const [visibleCount, setVisibleCount] = React.useState(18);

    // Initial state: No coaches loaded until search
    React.useEffect(() => {
        setLoading(false);
    }, []);

    const handleSearch = async () => {
        setLoading(true);
        try {
            let searchCoordinates: [number, number] | null = null;

            // Geocode location if provided
            if (locationTerm && locationTerm !== "Current Location") {
                const coords = await getCoordinates(locationTerm);
                if (coords && coords.length === 2) {
                    searchCoordinates = [coords[0], coords[1]];
                } else {
                    console.warn("Could not geocode location");
                    alert("Could not find location. Please try another city.");
                    setLoading(false);
                    return;
                }
            } else if (locationTerm === "Current Location" && lastCoordinates) {
                // Use stored coordinates
                searchCoordinates = lastCoordinates;
            } else {
                alert("Please enter a location to search.");
                setLoading(false);
                return;
            }

            // Save for later
            if (searchCoordinates) {
                setLastCoordinates(searchCoordinates);
            }

            // Fetch new list based on coordinates and radius
            const coaches = await searchCoaches(searchCoordinates!, Number(radius));
            setAllCoaches(coaches);

            // Client-side filter by name
            let filtered = coaches;
            if (searchTerm) {
                const lowerTerm = searchTerm.toLowerCase();
                filtered = filtered.filter((coach: any) =>
                    coach.name?.toLowerCase().includes(lowerTerm)
                );
            }

            setDisplayedCoaches(filtered);
            setVisibleCount(18); // Reset pagination on new search

        } catch (error) {
            console.error("Search failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCurrentLocation = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(async (position) => {
                const coords: [number, number] = [position.coords.longitude, position.coords.latitude];
                setLocationTerm("Current Location");
                setLastCoordinates(coords);
                try {
                    const coaches = await searchCoaches(coords, Number(radius));
                    setAllCoaches(coaches);
                    setDisplayedCoaches(coaches);
                    setSearchTerm("");
                    setVisibleCount(18); // Reset pagination
                } catch (error) {
                    console.error("Error fetching near me", error);
                } finally {
                    setLoading(false);
                }
            }, (error) => {
                console.error("Geolocation error", error);
                setLoading(false);
                alert("Unable to retrieve your location");
            });
        } else {
            alert("Geolocation is not supported by your browser");
        }
    };

    return (
        <div className="bg-[#E5E5E5] min-h-screen font-poppins">
            {/* Search Header */}
            <div className="bg-black text-white p-4">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="hidden md:block text-gray-500 text-sm">
                        {/* Body [headerSpacer] */}
                    </div>

                    {/* Search Inputs */}
                    <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto items-center">
                        <div className="flex items-center bg-[#1A1A1A] rounded overflow-hidden border border-[#333]">
                            <span className="px-3 text-sm font-bold text-white">Find</span>
                            <input
                                type="text"
                                placeholder="Trainer Name"
                                className="bg-transparent text-gray-400 p-2 text-sm focus:outline-none w-40"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center bg-[#1A1A1A] rounded overflow-hidden border border-[#333]">
                            <span className="px-3 text-sm font-bold text-white">Near:</span>
                            <input
                                type="text"
                                placeholder="Location"
                                className="bg-transparent text-gray-400 p-2 text-sm focus:outline-none w-40"
                                value={locationTerm}
                                onChange={(e) => setLocationTerm(e.target.value)}
                            />
                            <button onClick={handleCurrentLocation} className="text-gray-400 hover:text-white px-2" title="Use Current Location">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex items-center bg-[#1A1A1A] rounded overflow-hidden border border-[#333]">
                            <span className="px-3 text-sm font-bold text-white">Radius:</span>
                            <input
                                type="number"
                                placeholder="50"
                                className="bg-transparent text-gray-400 p-2 text-sm focus:outline-none w-16"
                                value={radius}
                                onChange={(e) => setRadius(Number(e.target.value))}
                            />
                            <span className="pr-3 text-sm text-gray-500">km</span>
                        </div>

                        <button
                            onClick={handleSearch}
                            className="bg-[#67BC2A] hover:bg-lime-600 text-white font-bold py-2 px-6 rounded text-sm uppercase transition-colors w-full md:w-auto"
                        >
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
                {loading ? (
                    <div className="text-center text-gray-500">Loading trainers...</div>
                ) : (
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {displayedCoaches.length > 0 ? (
                            displayedCoaches.slice(0, visibleCount).map((coach, index) => (
                                <Link key={coach._id || index} href={`/profiles/${coach._id || index}`}>
                                    <TrainerCard
                                        name={coach.name || "Unknown Trainer"}
                                        location={coach.location || "Unknown Location"}
                                        image={coach.image || "/Hero.png"}
                                        studioName={coach.studioName || ""}
                                    />
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-full text-center text-gray-500">No trainers found.</div>
                        )}
                    </div>
                )}

                {/* Load More Button - Logic for pagination can be added later */}
                {!loading && displayedCoaches.length > visibleCount && (
                    <div className="flex justify-center mt-16">
                        <button
                            onClick={() => setVisibleCount((prev) => prev + 18)}
                            className="border border-gray-400 text-gray-600 hover:border-black hover:text-black font-medium py-3 px-8 rounded transition-colors text-sm uppercase bg-transparent"
                        >
                            Load More Trainers
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
