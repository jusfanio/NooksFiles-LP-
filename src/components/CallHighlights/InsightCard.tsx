import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  variant: "positive" | "coachable";
  children: React.ReactNode;
}

const VARIANT_CONFIG = {
  positive: {
    borderColor: "success.main",
  },
  coachable: {
    borderColor: "error.main",
  },
} as const;

/**
 * Reusable card container matching the Insights section styling.
 * Top stroke color varies by variant; body uses theme surface colors
 * so it works in both light and dark modes.
 */
export const InsightCard: React.FC<InsightCardProps> = ({
  icon,
  title,
  variant,
  children,
}) => {
  const config = VARIANT_CONFIG[variant];

  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        borderRadius: 2,
        border: 1,
        borderColor: "divider",
        borderTopWidth: 3,
        borderTopStyle: "solid",
        borderTopColor: config.borderColor,
        bgcolor: "background.paper",
        overflow: "hidden",
      }}
    >
      {/* Card header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 3,
          py: 2,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: config.borderColor,
          }}
        >
          {icon}
        </Box>
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
      </Box>

      {/* Card body */}
      {children}
    </Box>
  );
};

export default InsightCard;
