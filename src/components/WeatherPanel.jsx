import React from "react";
import { Box, Typography, Grid, Divider } from "@mui/material";
import Metric from "./Metric";

function WeatherPanel({ title, data, toTitle, formatLocalTime }) {
  if (!data) return null;

  return (
    <Box sx={{ mt: 1.5 }}>
      {title && (
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.85)" }}>
          {title}
        </Typography>
      )}

      <Divider
        sx={{ borderColor: "rgba(255,255,255,0.18)", mt: title ? 0.5 : 0 }}
      />

      <Box
        sx={{
          mt: 2,
          p: { xs: 2, sm: 3 },
          borderRadius: 3,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={8}>
            <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
              {data.name}
              {data.sys?.country ? `, ${data.sys.country}` : ""}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.85)", mt: 0.5 }}>
              {toTitle(data.weather?.[0]?.description)}
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                letterSpacing: -1,
                mt: 1,
                textShadow: "0 8px 30px rgba(0,0,0,0.35)",
              }}
            >
              {Math.round(data.main?.temp)}°C
            </Typography>
          </Grid>

          <Grid item xs={4} sx={{ textAlign: "right" }}>
            <Box
              component="img"
              alt="Weather Icon"
              src={`https://openweathermap.org/img/wn/${data.weather?.[0]?.icon}@2x.png`}
              sx={{
                width: 96,
                height: 96,
                filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))",
              }}
            />
            <Typography sx={{ color: "rgba(255,255,255,0.7)", mt: 0.5 }}>
              Updated {formatLocalTime(data.dt, data.timezone)}
            </Typography>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={6} sm={3}>
            <Metric
              label="Feels like"
              value={`${Math.round(data.main?.feels_like)}°C`}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <Metric label="Humidity" value={`${data.main?.humidity}%`} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <Metric
              label="Wind"
              value={`${Math.round(data.wind?.speed)} m/s`}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <Metric
              label="Min/Max"
              value={`${Math.round(data.main?.temp_min)}° / ${Math.round(
                data.main?.temp_max
              )}°`}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={6}>
            <Metric
              label="Sunrise"
              value={formatLocalTime(data.sys?.sunrise, data.timezone)}
            />
          </Grid>
          <Grid item xs={6}>
            <Metric
              label="Sunset"
              value={formatLocalTime(data.sys?.sunset, data.timezone)}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default WeatherPanel;
