import { useState, useEffect } from "react";
import axios from "axios";

const PracticeCodeGenerator = () => {
  const [quote, setQuote] = useState("");

  const apiCallFunc = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/quotes/random");

      setQuote(response.data.quote);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadInitialQuote = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/quotes/random");

        setQuote(response.data.quote);
      } catch (error) {
        console.log(error);
      }
    };

    loadInitialQuote();
  }, []);

  return (
    <main className="quote-page">
      <section className="quote-box">
        <p className="quote-mark">"</p>
        <h1 className="quote-text">{quote || "Loading quote..."}</h1>
      </section>

      <button className="quote-button" onClick={apiCallFunc}>
        Generate Quote
      </button>
    </main>
  );
};

export default PracticeCodeGenerator;