// Real API service

export const searchCoaches = async (coordinates, radius = 50) => {
    // Default radius to 50 if not provided (though page passes it or state defaults)
    // Ensure radius is a number
    const searchRadius = Number(radius) || 50;

    try {
        const response = await fetch('https://stage.wellnessz.in/api/app/location/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                clientLocation: {
                    coordinates: coordinates
                },
                radius: searchRadius
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Map the API response to the format expected by the UI (TrainerCard)
        // Assuming the API returns an array of trainer objects. 
        // We need to inspect the actual response structure, but based on typical patterns:
        const results = data.coaches || data.data || data; // Handle { coaches: [...] }, { data: [...] } or [...]

        if (!Array.isArray(results)) {
            console.warn("API returned non-array:", results);
            return [];
        }

        return results.map(item => ({
            id: item._id || item.id,
            _id: item._id, // Keep original ID for linking
            name: item.name || item.fullName || "Unknown Trainer",
            // Location might be nested or a string
            location: item.city || item.address?.city || "Unknown Location",
            // Image might be 'profilePicture', 'avatar', or 'image'
            image: item.profilePicture || item.image || "/Hero.png",
            studioName: item.studioName || item.businessName
        }));

    } catch (error) {
        console.error("Search Coaches API Error:", error);
        return []; // Return empty array on error to prevent grid crash
    }
};

export const getProfile = async (coachId) => {
    // Placeholder for profile fetch if needed later
    // The user provided a curl for profile but with a POST body that looked like an update?
    // "curl --location 'https://stage.wellnessz.in/api/app/location/profile' ... --data '{ "coachId": "oii065" ... }'"
    // If it's a POST to fetch, we can implement it here.
    try {
        const response = await fetch('https://stage.wellnessz.in/api/app/location/profile', {
            method: 'POST', // As per user curl (though unusual for fetch)
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                coachId: coachId,
                // Add other fields if required by API to even *get* the profile?
                // The user's curl had city, location, privacy... maybe it determines *visibility*?
                // For now, let's assume simple ID fetch if possible or just log it.
            }),
        });
        return await response.json();
    } catch (e) {
        console.error(e);
        return null;
    }
};

// Update/Create Profile (Get Listed)
export const updateProfile = async (profileData) => {
    try {
        const response = await fetch('https://stage.wellnessz.in/api/app/location/profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(profileData),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Update Profile Error:", error);
        throw error;
    }
};
