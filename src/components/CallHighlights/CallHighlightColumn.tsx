import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ButtonBase from "@mui/material/ButtonBase";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import WarningIcon from "@mui/icons-material/Warning";
import InsightCard from "./InsightCard";
import CallHighlightItem from "./CallHighlightItem";
import type { CallHighlightColumn as ColumnData } from "./types";

const DEFAULT_VISIBLE = 3;

const COLUMN_CONFIG = {
  positive: {
    icon: <ThumbUpIcon fontSize="small" />,
    title: "Where the rep did well",
  },
  coachable: {
    icon: <WarningIcon fontSize="small" />,
    title: "Coachable calls",
  },
} as const;

interface CallHighlightColumnProps {
  data: ColumnData;
}

export const CallHighlightColumnComponent: React.FC<
  CallHighlightColumnProps
> = ({ data }) => {
  const [expanded, setExpanded] = useState(false);
  const config = COLUMN_CONFIG[data.variant];
  const hasMore = data.calls.length > DEFAULT_VISIBLE;
  const visibleCalls = expanded
    ? data.calls
    : data.calls.slice(0, DEFAULT_VISIBLE);

  return (
    <InsightCard
      icon={config.icon}
      title={data.title || config.title}
      variant={data.variant}
    >
      {/* Call list */}
      <Box>
        {visibleCalls.map((call, idx) => (
          <CallHighlightItem
            key={call.id}
            call={call}
            variant={data.variant}
            showDivider={idx < visibleCalls.length - 1 || hasMore}
          />
        ))}
      </Box>

      {/* Expand / collapse toggle */}
      {hasMore && (
        <Box
          sx={{
            borderTop: 1,
            borderColor: "divider",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <ButtonBase
            onClick={() => setExpanded((prev) => !prev)}
            sx={{
              width: "100%",
              py: 1.5,
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <Typography variant="body2" fontWeight={500} color="primary">
              {expanded
                ? "View less"
                : `View ${data.calls.length - DEFAULT_VISIBLE} more`}
            </Typography>
          </ButtonBase>
        </Box>
      )}
    </InsightCard>
  );
};

export default CallHighlightColumnComponent;
