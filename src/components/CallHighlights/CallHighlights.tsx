import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CallHighlightColumnComponent from "./CallHighlightColumn";
import type { CallHighlightColumn } from "./types";

interface CallHighlightsProps {
  columns: CallHighlightColumn[];
  viewAllCallsUrl?: string;
}

/**
 * Top-level "Call Highlights" section.
 * Renders a 2-column layout: positive (left) and coachable (right).
 * Falls back gracefully if fewer than 2 columns are provided.
 */
export const CallHighlights: React.FC<CallHighlightsProps> = ({
  columns,
  viewAllCallsUrl,
}) => {
  const positiveColumn = columns.find((c) => c.variant === "positive");
  const coachableColumn = columns.find((c) => c.variant === "coachable");

  return (
    <Box component="section" sx={{ width: "100%" }}>
      {/* Section header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2.5,
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          Call Highlights
        </Typography>
        {viewAllCallsUrl && (
          <Link
            href={viewAllCallsUrl}
            underline="hover"
            variant="body2"
            fontWeight={500}
            sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
          >
            View all calls
            <OpenInNewIcon sx={{ fontSize: 14 }} />
          </Link>
        )}
      </Box>

      {/* 2-column card layout */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
          alignItems: "start",
        }}
      >
        {positiveColumn && (
          <CallHighlightColumnComponent data={positiveColumn} />
        )}
        {coachableColumn && (
          <CallHighlightColumnComponent data={coachableColumn} />
        )}
      </Box>
    </Box>
  );
};

export default CallHighlights;
