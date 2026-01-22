
export const getCoordinates = async (address) => {
    if (!address) return null;

    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);

        if (!response.ok) {
            throw new Error('Geocoding failed');
        }

        const data = await response.json();

        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            return [lon, lat];
        }

        return null;
    } catch (error) {
        console.error("Geocoding Error:", error);
        return null;
    }
};

export const getCityName = async (lat, lon) => {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);

        if (!response.ok) {
            throw new Error('Reverse geocoding failed');
        }

        const data = await response.json();

        const address = data.address;
        const city = address.city || address.town || address.village || address.suburb || "Unknown Location";

        return city;
    } catch (error) {
        console.error("Reverse Geocoding Error:", error);
        return null;
    }
}
