import React, { useState } from "react";
import "./App.css";
import AboutUs from "./AboutUs";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  return (
    <div>
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Where Serenity Meets Nature</p>
            <button className="get-started-btn" onClick={handleGetStarted}>
              Get Started
            </button>
            <AboutUs />
          </div>
        </div>
      ) : (
        <div>
          <h2>Products Page</h2>
        </div>
      )}
    </div>
  );
}

export default App;
