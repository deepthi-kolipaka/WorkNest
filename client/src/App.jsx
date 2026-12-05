
import { useEffect, useState } from "react";
import "./App.css";
import MapView from "./components/MapView";

function App() {
  const [workplace, setWorkplace] = useState("");
  const [location, setLocation] = useState("");
  const [serverStatus, setServerStatus] = useState("Checking...");
  const [message, setMessage] = useState("");
  const [accommodations, setAccommodations] = useState([]);
  const [workplaceData, setWorkplaceData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check backend connection
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error");
        }
        return response.json();
      })
      .then(() => setServerStatus("Connected"))
      .catch(() => setServerStatus("Disconnected"));
  }, []);

  // Search workplace and nearby accommodations
  const handleSearch = async (event) => {
    event.preventDefault();

    if (!workplace.trim() || !location.trim()) {
      setMessage("Please enter both workplace and city.");
      setAccommodations([]);
      setWorkplaceData(null);
      return;
    }

    setLoading(true);
    setMessage("");
    setAccommodations([]);
    setWorkplaceData(null);

    try {
      // Step 1: Find workplace coordinates
      const workplaceResponse = await fetch(
        `http://localhost:5000/api/workplaces/search?workplace=${encodeURIComponent(
          workplace
        )}&city=${encodeURIComponent(location)}`
      );

      const workplaceResult = await workplaceResponse.json();

      if (!workplaceResponse.ok) {
        throw new Error(
          workplaceResult.message || "Workplace not found."
        );
      }

      const { latitude, longitude, displayName } =
        workplaceResult.data;

      // Save workplace information for the map
      setWorkplaceData({
        name: workplace,
        latitude,
        longitude,
        displayName,
      });

      // Step 2: Find accommodations using workplace coordinates
      const accommodationResponse = await fetch(
        `http://localhost:5000/api/accommodations/search?city=${encodeURIComponent(
          location
        )}&latitude=${latitude}&longitude=${longitude}`
      );

      const result = await accommodationResponse.json();

      if (!accommodationResponse.ok) {
        throw new Error(
          result.message || "Accommodation search failed."
        );
      }

      // Step 3: Sort by calculated distance
      const sortedResults = [...result.data].sort(
        (a, b) => a.distance - b.distance
      );

      setAccommodations(sortedResults);

      if (sortedResults.length === 0) {
        setMessage(
          `No demo accommodations found in ${location}.`
        );
      } else {
        setMessage(
          `${result.count} demo accommodations found near ${workplace}.`
        );
      }

      console.log("Matched workplace:", displayName);
      console.log("Latitude:", latitude);
      console.log("Longitude:", longitude);

    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a href="/" className="logo">
          Work<span>Nest</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#search">Find Accommodation</a>
        </div>

        <a href="#search" className="nav-button">
          Get Started
        </a>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              YOUR NEXT STAY STARTS HERE
            </p>

            <h1>
              Find a place to stay
              <br />
              <span>closer to your work.</span>
            </h1>

            <p className="hero-description">
              Discover nearby PGs and accommodations based on your
              workplace. Spend less time travelling and more time
              focusing on what matters.
            </p>

            <a href="#search" className="primary-button">
              Find Your Stay
            </a>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-icon">W</div>

              <h2>Your work. Your place.</h2>

              <p>
                A better stay, closer to your workplace.
              </p>

              <div className="visual-line"></div>

              <div className="visual-detail">
                <span>Workplace</span>
                <strong>Nearby accommodation</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section" id="search">
          <div className="section-heading">
            <p className="eyebrow">START EXPLORING</p>

            <h2>Where do you want to stay?</h2>

            <p>
              Enter your workplace and preferred city to get started.
            </p>
          </div>

          <form className="search-box" onSubmit={handleSearch}>
            <div className="field">
              <label htmlFor="workplace">
                Workplace or Company
              </label>

              <input
                id="workplace"
                type="text"
                placeholder="e.g. Microsoft, Google, IIT..."
                value={workplace}
                onChange={(e) => setWorkplace(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="location">
                City or Location
              </label>

              <input
                id="location"
                type="text"
                placeholder="e.g. Hyderabad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="search-button"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {message && (
            <p className="search-message">{message}</p>
          )}

          {loading && (
            <p className="search-message">
              Finding accommodations...
            </p>
          )}

          {/* Map Section */}
          {workplaceData && accommodations.length > 0 && (
            <section className="map-section">
              <div className="section-heading">
                <p className="eyebrow">EXPLORE LOCATIONS</p>

                <h2>Workplace and nearby PGs</h2>

                <p>
                  Explore the locations of your workplace and
                  accommodation options.
                </p>
              </div>

              <MapView
                workplace={workplaceData}
                accommodations={accommodations}
              />
            </section>
          )}

          {/* Accommodation Results */}
          {accommodations.length > 0 && (
            <div className="results-section">
              <div className="results-heading">
                <div>
                  <p className="eyebrow">AVAILABLE OPTIONS</p>
                  <h2>Nearby accommodations</h2>
                </div>

                <span>
                  {accommodations.length} demo listings
                </span>
              </div>

              <div className="accommodation-grid">
                {accommodations.map((item) => (
                  <article
                    className="accommodation-card"
                    key={item.id}
                  >
                    <div className="pg-placeholder">PG</div>

                    <div className="pg-details">
                      <h3>{item.name}</h3>

                      <p>
                        {item.area}, {item.city}
                      </p>

                      <div className="pg-info">
                        <span>
                          ₹{item.price.toLocaleString("en-IN")}/month
                        </span>

                        <span>{item.distance} km</span>

                        <span>
                          Rating: {item.rating}/5
                        </span>
                      </div>

                      <span className="demo-label">
                        Demo listing
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* About Section */}
        <section className="about-section" id="about">
          <p className="eyebrow">WHY WORKNEST?</p>

          <h2>Make your daily commute simpler.</h2>

          <div className="feature-grid">
            <article className="feature-card">
              <h3>Workplace-based search</h3>

              <p>
                Start your accommodation search using your office,
                college, or workplace.
              </p>
            </article>

            <article className="feature-card">
              <h3>Compare nearby stays</h3>

              <p>
                Discover accommodation options and compare their
                distance from your workplace.
              </p>
            </article>

            <article className="feature-card">
              <h3>Plan your commute</h3>

              <p>
                Make better location decisions with commute
                information and map routes.
              </p>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>
          WorkNest — Find the best place to stay near your workplace.
        </p>

        <span>API Status: {serverStatus}</span>
      </footer>
    </div>
  );
}

export default App;
