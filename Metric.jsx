import React from "react";
import { Box, Typography } from "@mui/material";

export default function Metric({ label, value }) {
  return (
    <Box
      sx={{
        p: 1.5,
        borderRadius: 2,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
        {label}
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 800 }}>
        {value ?? "-"}
      </Typography>
    </Box>
  );
}
