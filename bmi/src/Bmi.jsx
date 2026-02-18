import React, { useState } from "react";
import "./Bmi.css";
import underImg from "./assets/underweight.png";
import normalImg from "./assets/normal.png";
import overImg from "./assets/overweight.png";
import obeseImg from "./assets/obese.png";
;

function Bmi() {

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [showResult, setShowResult] = useState(false);

  const calculateBMI = (e) => {
    e.preventDefault();
    if (!weight || !height) {
      alert("Please enter both height and weight");
      return;
    }
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    }
    else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory("Normal Weight");
    }
    else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory("Overweight");
    }
    else {
      setCategory("Obese");
    }

    setShowResult(true);
  };

 
  const getCategoryImage = () => {
    if (category === "Underweight") return underImg;
    if (category === "Normal Weight") return normalImg;
    if (category === "Overweight") return overImg;
    if (category === "Obese") return obeseImg;
    return null;
  };

  return (
    <div className="bmi-container">

      {!showResult ? (
        <>
          <h2>BMI Calculator</h2>

          <form onSubmit={calculateBMI}>
            <input
              type="number"
              placeholder="Enter weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter height (cm)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />

            <button type="submit">Calculate BMI</button>
          </form>
        </>
      ) : (
        <div className="result">

         
          <img
            src={getCategoryImage()}
            alt={category}
            className="bmi-img"
          />

          <h3>Your BMI: {bmi}</h3>
          <p>Category: {category}</p>

          <button onClick={() => {
            setShowResult(false);
            setWeight("");
            setHeight("");
            setBmi(null);
            setCategory("");
          }}>
            Recalculate
          </button>

        </div>
      )}

    </div>
  );
}

export default Bmi;