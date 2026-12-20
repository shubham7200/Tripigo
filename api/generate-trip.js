
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const {
      destination,
      startDate,
      endDate,
      travelers,
      budget,
      styles,
    } = req.body || {};

    if (
      !destination ||
      !startDate ||
      !endDate ||
      !travelers ||
      !budget ||
      !Array.isArray(styles) ||
      styles.length === 0
    ) {
      return res.status(400).json({
        error: "Please provide all required travel details.",
      });
    }

    if (endDate < startDate) {
      return res.status(400).json({
        error: "Return date must be after departure date.",
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is not configured on the server.",
      });
    }

    const prompt = `
You are Tripigo, an expert AI travel planner.

Create a practical, personalized travel itinerary using these details:

Destination: ${destination}
Departure: ${startDate}
Return: ${endDate}
Travelers: ${travelers}
Budget: ${budget}
Travel interests: ${styles.join(", ")}

Requirements:
1. Create a day-by-day itinerary.
2. Suggest suitable attractions and activities.
3. Include food and local experiences.
4. Suggest a sensible daily schedule.
5. Give approximate budget guidance.
6. Include useful travel tips.
7. Do not invent live prices, bookings, weather or availability.
8. Mention that recommendations should be verified before booking.
9. Format the answer using clear Markdown headings and lists.
`;

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-5.5",
          instructions:
            "Create helpful, realistic travel plans. Be clear about estimates and uncertainty.",
          input: prompt,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI API error:", data);

      return res.status(response.status).json({
        error:
          data.error?.message ||
          "Unable to generate your travel itinerary.",
      });
    }

    const itinerary = (data.output || [])
      .filter((item) => item.type === "message")
      .flatMap((item) => item.content || [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n");

    if (!itinerary) {
      return res.status(500).json({
        error: "The AI returned an empty itinerary. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      itinerary,
    });
  } catch (error) {
    console.error("Tripigo generation error:", error);

    return res.status(500).json({
      error: "Something went wrong. Please try again.",
    });
  }
}
