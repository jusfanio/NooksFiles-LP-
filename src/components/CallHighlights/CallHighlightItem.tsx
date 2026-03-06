import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import type { CallHighlightEntry } from "./types";

interface CallHighlightItemProps {
  call: CallHighlightEntry;
  variant?: "positive" | "coachable";
  showDivider?: boolean;
}

const INSIGHT_COLOR_MAP = {
  positive: "success.main",
  coachable: "error.main",
} as const;

export const CallHighlightItem: React.FC<CallHighlightItemProps> = ({
  call,
  variant,
  showDivider = true,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        px: 3,
        py: 2,
        ...(showDivider && {
          borderBottom: 1,
          borderColor: "divider",
        }),
      }}
    >
      {/* Row 1: Name + metadata + view call */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Left: name & role */}
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {call.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {call.title}
            {call.company ? ` at ${call.company}` : ""}
          </Typography>
        </Box>

        {/* Right: time, date, view call */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexShrink: 0,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 14, color: "text.secondary" }} />
            <Typography variant="caption" color="text.secondary">
              {call.duration}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <CalendarTodayIcon
              sx={{ fontSize: 14, color: "text.secondary" }}
            />
            <Typography variant="caption" color="text.secondary">
              {call.date}
            </Typography>
          </Box>
          <Link
            href={call.viewCallUrl ?? "#"}
            underline="hover"
            variant="caption"
            fontWeight={500}
            sx={{ whiteSpace: "nowrap" }}
          >
            View call
          </Link>
        </Box>
      </Box>

      {/* Row 2: Disposition tags */}
      {call.dispositions.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {call.dispositions.map((d, idx) => (
            <Chip
              key={idx}
              label={d.label}
              size="small"
              color={d.color ?? "default"}
              variant="outlined"
              sx={{ height: 24, fontSize: "0.75rem" }}
            />
          ))}
        </Box>
      )}

      {/* Row 3: Insight labels */}
      {call.insights.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {call.insights.map((insight, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <Typography
                  variant="caption"
                  color="text.disabled"
                  sx={{ mx: 0.25, userSelect: "none" }}
                >
                  |
                </Typography>
              )}
              <Typography
                variant="caption"
                fontWeight={500}
                color={
                  variant ? INSIGHT_COLOR_MAP[variant] : "text.primary"
                }
              >
                {insight}
              </Typography>
            </React.Fragment>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default CallHighlightItem;
