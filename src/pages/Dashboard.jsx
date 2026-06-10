import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatsCard from "../components/StatsCard";
import RateEngine from "../components/RateEngine";
import HubStatus from "../components/HubStatus";

import "../assets/css/dashboard.css";

function Dashboard() {

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN AREA */}

      <div className="main-area">

        <div className="container-fluid p-0 m-0">

          {/* TOPBAR */}

          <Topbar />

          {/* STATS */}

          <div className="row gx-2 gy-2">

            <div className="col-lg-3 col-md-6 col-12">
              <StatsCard
                number="24"
                title="Active Hubs"
                color="cyan"
              />
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <StatsCard
                number="1,842"
                title="Live Bookings"
                color="orange"
              />
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <StatsCard
                number="₹12.4k"
                title="Revenue Today"
                color="mint"
              />
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <StatsCard
                number="94%"
                title="Occupancy"
                color="yellow"
              />
            </div>

          </div>

          {/* PANELS */}

          <div className="row gx-2 gy-2 mt-1">

            <div className="col-lg-6 col-12">
              <RateEngine />
            </div>

            <div className="col-lg-6 col-12">
              <HubStatus />
            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;