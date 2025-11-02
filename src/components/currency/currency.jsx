import axios from "axios";
import { useState } from "react";
import { FaArrowAltCircleRight } from "react-icons/fa";
import "./style/currency.css";

let BASE_URL = Process.env.REACT_APP_BASE_URL;
let API_KEY = Process.env.REACT_APP_API_KEY;

function Currency() {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("TRY");
  const [toCurrency, setToCurrency] = useState("USD");
  const [result, setResult] = useState(0);
  async function button() {
    const response = await axios.get(
      `${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`
    );
    const final = response.data.data[toCurrency] * amount;
    setResult(final.toFixed(2));
  }
  return (
    <div className="currency-div">
      <div className="title">DÖVİZ ÇEVİRİCİ</div>
      <div
        style={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        <input
          type="number"
          placeholder="Amount"
          className="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          className="from-currency"
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          <option value="TRY">TRY</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <FaArrowAltCircleRight
          style={{ marginRight: "10px", fontSize: "24px" }}
        />
        <select
          className="to-currency"
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="TRY">TRY</option>
        </select>
        <input
          type="number"
          placeholder="Result"
          className="result"
          value={result}
          onChange={(e) => setResult(e.target.value)}
        />
      </div>
      <div>
        <button className="convert-button" onClick={button}>
          Convert
        </button>
      </div>
    </div>
  );
}

export default Currency;
