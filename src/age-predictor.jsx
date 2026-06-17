import { useState } from "react";
import axios from "axios";

function AgeGenerator() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  const ageFunction = async () => {
    // Prevent API call if input is empty or just spaces
    if (!name.trim()) {
      setAge("Please enter a name first.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`https://api.agify.io?name=${name}`);

      // Handle cases where the API doesn't recognize the name and returns null
      if (response.data.age === null) {
        setAge("Unknown (name not found in database)");
      } else {
        setAge(response.data.age);
      }
    } catch (error) {
      console.error("API Error:", error);
      setAge("Failed to fetch age. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const clearName = () => {
    setName("");
    setAge("");
  };

  return (
    <main className="quote-page">
      <h1>Age Generator</h1>

      <input
        type="text"
        placeholder="Enter a name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={ageFunction} disabled={loading}>
        {loading ? "Predicting..." : "Predict Age"}
      </button>
      <button onClick={clearName}>Clear</button>
      
      <p>The estimated age is: {age}</p>
    </main>
  );
}

export default AgeGenerator;