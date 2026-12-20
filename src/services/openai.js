const API_URL = import.meta.env.DEV
  ? "http://127.0.0.1:5000/api/generate-trip"
  : "/api/generate-trip";

export const generateTripPlan = async (tripDetails) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tripDetails),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error ||
        data.message ||
        "Failed to generate trip plan"
      );
    }

    return data.itinerary;

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};