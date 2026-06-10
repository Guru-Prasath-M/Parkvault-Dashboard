function RateEngine() {
  return (
    <div className="dashboard-panel">

      <h4>Dynamic Rate Engine</h4>

      <p className="small-text">
        Hub: Central Agra Parking · Peak Hours: ON
      </p>

      <div className="slider-box">

        <div className="d-flex justify-content-between">
          <span>Base Rate (₹/hr)</span>
          <strong>₹45</strong>
        </div>

        <input type="range" className="form-range" />

      </div>

      <div className="slider-box">

        <div className="d-flex justify-content-between">
          <span>Peak Multiplier</span>
          <strong>x 2.4</strong>
        </div>

        <input type="range" className="form-range orange-range" />

      </div>

      <div className="slider-box">

        <div className="d-flex justify-content-between">
          <span>Early Bird Disc.</span>
          <strong>30%</strong>
        </div>

        <input type="range" className="form-range mint-range" />

      </div>

      <button className="sync-btn">
        💾 Save & Sync to Firestore
      </button>

    </div>
  );
}

export default RateEngine;