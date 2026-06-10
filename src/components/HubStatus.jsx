import StatusBadge from "./StatusBadge";

function HubStatus() {
  return (
    <div className="dashboard-panel">

      <h4>Live Hub Status</h4>

      <div className="hub-list">

        <div className="hub-item">

          <div>
            <span className="dot orange"></span>
            Central Agra
          </div>

          <span>87%</span>

          <span>₹108/hr</span>

          <StatusBadge text="PEAK" type="peak" />

        </div>

        <div className="hub-item">

          <div>
            <span className="dot cyan"></span>
            Fatehabad Rd
          </div>

          <span>62%</span>

          <span>₹45/hr</span>

          <StatusBadge text="ACTIVE" type="active" />

        </div>

        <div className="hub-item">

          <div>
            <span className="dot cyan"></span>
            Sikandra Hub
          </div>

          <span>45%</span>

          <span>₹31/hr</span>

          <StatusBadge text="ACTIVE" type="active" />

        </div>

        <div className="hub-item">

          <div>
            <span className="dot mint"></span>
            Bypass Node
          </div>

          <span>12%</span>

          <span>₹22/hr</span>

          <StatusBadge text="LOW" type="low" />

        </div>

        <div className="hub-item">

          <div>
            <span className="dot red"></span>
            Airport Link
          </div>

          <span>0%</span>

          <span>—</span>

          <StatusBadge text="OFFLINE" type="offline" />

        </div>

      </div>

    </div>
  );
}

export default HubStatus;