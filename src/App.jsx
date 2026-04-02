import { useState, useEffect } from "react";
import "./index.css";

//https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD

const API_URL = "https://api.frankfurter.app";
function App() {
  // State to hold the list of currencies fetched from the API
  const [currencies, setCurrencies] = useState([]);
  // State to hold the selected "from" currency
  const [fromCurrency, setFromCurrency] = useState("EUR");
  // State to hold the selected "to" currency
  const [toCurrency, setToCurrency] = useState("USD");
  // State to hold the amount to be converted
  const [amount, setAmount] = useState(1);
  // State to hold the converted amount
  const [convertedAmount, setConvertedAmount] = useState(null);
  // State to hold any error messages
  const [error, setError] = useState(null);
  // State to indicate loading status
  const [isLoading, setIsLoading] = useState(false);

  // Fetch the list of available currencies on component mount
  useEffect(() => {
    async function getCurrencies() {
      try {
        const res = await fetch(`${API_URL}/latest`);
        const data = await res.json();
        // Store the currency keys (like "USD", "EUR") in the state
        setCurrencies(Object.keys(data.rates));
      } catch {
        setError("Failed to fetch currencies"); // Set an error message if the fetch fails
      }
    }
    getCurrencies(); // Call the function to fetch currencies
  }, []); // Empty dependency array ensures this runs only once

  // Handle the conversion process when the user clicks "Convert"
  async function handleConvert() {
    // Validate that the amount is greater than 0
    if (!amount || amount <= 0) {
      setError("Amount must be greater than zero");
      return;
    }
    setError(null); // Clear any previous error messages
    setIsLoading(true); // Set loading state to true
    try {
      // Fetch the conversion rate between the selected currencies
      const res = await fetch(
        `${API_URL}/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );
      const data = await res.json();
      console.log(data); // Log the API response for debugging
      // Set the converted amount in the state
      setConvertedAmount(data.rates[toCurrency]);
    } catch {
      setError("Failed to convert currencies"); // Set an error message if the fetch fails
    } finally {
      setIsLoading(false); // Set loading state to false once the process is done
    }
  }

  return (
    <div className="app">
      <h1>Currency Exchange Calculator</h1>

      <div className="converter-container">
        {/* Display error messages if there are any */}
        {error && <p className="error">{error}</p>}

        <div className="input-group">
          {/* Input field for the amount to be converted */}
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)} // Update state when input changes
            type="number"
            placeholder="Amount"
            className="input-field"
          />

          {/* Dropdown for selecting the "from" currency */}
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)} // Update state when selection changes
            className="dropdown"
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <span className="arrow">→</span>

          {/* Dropdown for selecting the "to" currency */}
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)} // Update state when selection changes
            className="dropdown"
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Button to trigger the conversion */}
        <button className="convert-button" onClick={handleConvert}>
          Convert
        </button>

        {/* Display a loading message when conversion is in progress */}
        {isLoading && <p className="loading">Converting...</p>}

        {/* Display the conversion result once available */}
        {convertedAmount !== null && !isLoading && (
          <p className="result">
            {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
