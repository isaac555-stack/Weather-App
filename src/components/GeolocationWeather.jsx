import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import WeatherPanel from "./WeatherPanel";

export default function GeolocationWeather({
  apiKey,
  toTitle,
  formatLocalTime,
}) {
  const [myLocationWeather, setMyLocationWeather] = useState(null);
  const [myLocationError, setMyLocationError] = useState("");
  const [locating, setLocating] = useState(true);

  useEffect(() => {
    const fetchMyLocation = async (lat, lon) => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        if (!res.ok) {
          let message = "Failed to fetch location weather.";
          try {
            const errData = await res.json();
            message = toTitle(errData?.message || message);
          } catch (err) {
            console.log(err);
          }
          throw new Error(message);
        }
        const data = await res.json();
        setMyLocationWeather(data);
      } catch (e) {
        setMyLocationWeather(null);
        setMyLocationError(e?.message || "Unable to load location weather.");
      } finally {
        setLocating(false);
      }
    };

    if (!("geolocation" in navigator)) {
      setMyLocationError("Geolocation is not supported by your browser.");
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchMyLocation(latitude, longitude);
      },
      (err) => {
        setMyLocationError(
          err?.message ||
            "Location permission denied. You can still search cities."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, [apiKey, toTitle]);

  return (
    <Card
      elevation={0}
      sx={{
        mt: 3,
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
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.85)" }}>
          My Location
        </Typography>

        {locating && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1 }}>
            <CircularProgress size={20} thickness={5} sx={{ color: "#fff" }} />
            <Typography sx={{ color: "rgba(255,255,255,0.85)" }}>
              Detecting your location...
            </Typography>
          </Box>
        )}

        {myLocationError && !locating && (
          <Alert severity="warning" sx={{ mt: 1.5, borderRadius: 2 }}>
            {myLocationError}
          </Alert>
        )}

        {myLocationWeather && !locating && (
          <Box sx={{ mt: 1.5 }}>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.18)" }} />
            <WeatherPanel
              title=""
              data={myLocationWeather}
              toTitle={toTitle}
              formatLocalTime={formatLocalTime}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
