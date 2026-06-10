import {
  BsGridFill,
  BsMap,
  BsCurrencyRupee,
  BsActivity,
  BsClipboardData,
  BsGearFill,
} from "react-icons/bs";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo-section">

        <div className="logo-circle">PV</div>

        <h5>ParkVault</h5>

      </div>

      <div className="menu-list">

        <a className="active">
          <BsGridFill />
          Dashboard
        </a>

        <a>
          <BsMap />
          Hub Mapper
        </a>

        <a>
          <BsCurrencyRupee />
          Rate Engine
        </a>

        <a>
          <BsActivity />
          Live Monitor
        </a>

        <a>
          <BsClipboardData />
          Audit Log
        </a>

        <a>
          <BsGearFill />
          Settings
        </a>

      </div>

    </div>
  );
}

export default Sidebar;