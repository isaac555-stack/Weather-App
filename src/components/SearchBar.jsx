import React from "react";
import { Grid, TextField, Button, InputAdornment } from "@mui/material";

export default function SearchBar({
  city,
  setCity,
  canSearch,
  onSearch,
  onKeyDown,
}) {
  return (
    <Grid container spacing={1}>
      <Grid item xs={12} sm={8}>
        <TextField
          fullWidth
          size="medium"
          label="Search city"
          placeholder="e.g. London, Lagos, Tokyo"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={onKeyDown}
          slotProps={{
            inputLabel: { style: { color: "rgba(255,255,255,0.9)" } },
            input: {
              startAdornment: (
                <InputAdornment position="start">🔍</InputAdornment>
              ),
              style: { color: "#fff" },
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              background: "rgba(255,255,255,0.06)",
              "& fieldset": { borderColor: "rgba(255,255,255,0.25)" },
              "&:hover fieldset": { borderColor: "rgba(255,255,255,0.45)" },
              "&.Mui-focused fieldset": { borderColor: "#fff" },
            },
            "& .MuiInputBase-input::placeholder": {
              color: "rgba(255,255,255,0.6)",
            },
          }}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <Button
          onClick={onSearch}
          disabled={!canSearch}
          fullWidth
          size="large"
          sx={{
            height: "100%",
            textTransform: "none",
            fontWeight: 700,
            color: "#fff",
            background: canSearch
              ? "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)"
              : "rgba(255,255,255,0.15)",
            borderRadius: 3,
            boxShadow: canSearch ? "0 10px 20px rgba(0,114,255,0.35)" : "none",
            "&:hover": {
              background: "linear-gradient(135deg, #02b6ee 0%, #0a65db 100%)",
            },
          }}
        >
          Get Weather
        </Button>
      </Grid>
    </Grid>
  );
}
