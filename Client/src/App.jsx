import { useState } from "react";
import Header from "./Components/Header";
import AssessmentForm from "./Components/AssessmentForm";
import ResultCard from "./Components/ResultCard";
import { predictMentalHealth } from "./Services/api";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); // { score, data }

  const handleSubmit = async (payload) => {
    setLoading(true);
    setError("");
    try {
      const score = await predictMentalHealth(payload);
      setResult({ score, data: payload });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page">
      <Header />
      <main className="container">
        {result ? (
          <ResultCard score={result.score} data={result.data} onReset={handleReset} />
        ) : (
          <AssessmentForm onSubmit={handleSubmit} loading={loading} apiError={error} />
        )}
      </main>
      <footer className="footer">MindTrack · Experimental research tool</footer>
    </div>
  );
}