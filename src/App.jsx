import { useState } from "react";

import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";

import SearchBar from "./components/SearchBar";
import WeatherPanel from "./components/WeatherPanel";
import GeolocationWeather from "./components/GeolocationWeather";

// ✅ STEP 1: Get a free API key from https://openweathermap.org/api
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export default function App() {
  // Search state
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  // Persistent Geolocation state is now managed inside GeolocationWeather component

  const canSearch = city.trim().length > 0 && !loading;

  const toTitle = (str) =>
    (str || "")
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const formatLocalTime = (unixSeconds, offsetSeconds = 0) => {
    if (!unixSeconds && unixSeconds !== 0) return "-";
    const d = new Date((unixSeconds + offsetSeconds) * 1000);
    const hh = String(d.getUTCHours()).padStart(2, "0");
    const mm = String(d.getUTCMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  };

  // Fetch by city name (search)
  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city.trim()
        )}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) {
        let message = "Failed to fetch weather.";
        try {
          const errData = await res.json();
          message = toTitle(errData?.message || message);
        } catch (err) {
          console.error("Error parsing error response:", err);
        }
        throw new Error(message);
      }

      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setWeather(null);
      setError(e?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && canSearch) {
      fetchWeather();
    }
  };

 const bgGradient =
    "linear-gradient(135deg, #43cea2 0%, #185a9d 50%, #74ebd5 100%)";

  return (
    <Box
      sx={{
        "@keyframes bgAnimation": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        minHeight: { xs: "100vh", md: "80vh" },
        background: bgGradient,
        animation: "bgAnimation 20s ease infinite",
        backgroundSize: "400% 400%",

        py: { xs: 4, md: 8 },
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              letterSpacing: 0.5,
              color: "#fff",
              textShadow: "0 6px 24px rgba(0,0,0,0.35)",
            }}
          >
            Ziko Weather Forecast 🌤️
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "rgba(255,255,255,0.8)" }}
          >
            Real-time weather with a clean, modern UI
          </Typography>
        </Box>

        {/* SEARCH + RESULTS Card */}
        <Card
          elevation={0}
          sx={{
            backdropFilter: "blur(16px)",
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 4,
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
            color: "#fff",
          }}
        >
          <CardContent>
            <SearchBar
              city={city}
              setCity={setCity}
              canSearch={canSearch}
              onSearch={fetchWeather}
              onKeyDown={handleKeyDown}
            />

            {error && (
              <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {loading && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <CircularProgress
                  size={28}
                  thickness={5}
                  sx={{ color: "#fff" }}
                />
              </Box>
            )}

            {weather && !loading && (
              <Box sx={{ mt: 3 }}>
                <Divider sx={{ borderColor: "rgba(255,255,255,0.18)" }} />
                <WeatherPanel
                  title="Search Results"
                  data={weather}
                  toTitle={toTitle}
                  formatLocalTime={formatLocalTime}
                />
              </Box>
            )}
          </CardContent>
        </Card>

        <GeolocationWeather
          apiKey={API_KEY}
          toTitle={toTitle}
          formatLocalTime={formatLocalTime}
        />

        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 2,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          Data by OpenWeather · Units: Metric (°C)
        </Typography>
      </Container>
    </Box>
  );
}
