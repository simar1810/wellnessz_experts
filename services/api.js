

export const searchCoaches = async (coordinates, radius = 50) => {
    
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

        
        const results = data.coaches || data.data || data; 

        if (!Array.isArray(results)) {
            console.warn("API returned non-array:", results);
            return [];
        }

        return results.map(item => ({
            id: item._id || item.id,
            _id: item._id, 
            name: item.name || item.fullName || "Unknown Trainer",
            location: item.city || item.address?.city || "Unknown Location",
            image: item.profilePicture || item.image || "/Hero.png",
            studioName: item.studioName || item.businessName
        }));

    } catch (error) {
        console.error("Search Coaches API Error:", error);
        return []; 
    }
};

export const getProfile = async (coachId) => {
    
    try {
        const response = await fetch('https://stage.wellnessz.in/api/app/location/profile', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                coachId: coachId,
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
