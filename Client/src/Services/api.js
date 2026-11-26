import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://mental-health-score-predictor-qkbn.onrender.com/",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});


export const SCORE_SCALE_MAX = null;

export async function predictMentalHealth(payload) {
  try {
    const { data } = await client.post("/predict", payload);
    const score = data?.predicted_mental_health_score;
    if (typeof score !== "number") {
      throw new Error("Unexpected response from the server.");
    }
    return score;
  } catch (err) {
    if (err.response) {
      const detail = err.response.data?.detail;
      throw new Error(
        typeof detail === "string"
          ? detail
          : "The server rejected the request. Please check your inputs."
      );
    }
    if (err.request) {
      throw new Error(
        "Cannot reach the server. Make sure the FastAPI backend is running on http://127.0.0.1:8000."
      );
    }
    throw err;
  }
}
