import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
   timeout: 120000,
  maxRetries: 0,
});

app.post("/api/generate-trip", async (req, res) => {
  try {
    console.log("Request received from React");
    const {
      destination,
      startDate,
      endDate,
      travelers,
      budget,
      styles,
    } = req.body;

    const prompt = `
      You are Tripigo, an expert AI travel planner.

      Create a detailed travel itinerary.

      Destination: ${destination}
      Start Date: ${startDate}
      End Date: ${endDate}
      Travelers: ${travelers}
      Budget: ${budget}
      Travel Styles: ${styles.join(", ")}

      Include:
      - Day-by-day itinerary
      - Places to visit
      - Food recommendations
      - Estimated expenses
      - Transportation suggestions
      - Travel tips

      Return the itinerary in Markdown format.
      Clearly label estimated prices.
    `;

    console.log("Sending request to OpenAI...");
console.time("OpenAI Response Time");
   const response = await client.responses.create({
  model: "gpt-6.1-terra",
  input: prompt,
  max_output_tokens: 4000,
});
console.log("Sending request to OpenAI...");
console.time("OpenAI Response Time");
    res.json({
      itinerary: response.output_text,
    });

  } catch (error) {
    console.error("Error name:", error.name);
console.error("Error message:", error.message);
console.error("Error cause:", error.cause);
console.error("HTTP status:", error.status);

    res.status(500).json({
      message: "Failed to generate trip plan",
    });
  }
});

app.listen(5000, "127.0.0.1", () => {
  console.log("Server running on port 5000");
});