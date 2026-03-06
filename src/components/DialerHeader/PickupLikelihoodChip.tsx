import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Checkbox from "@mui/material/Checkbox";
import ButtonBase from "@mui/material/ButtonBase";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const LIKELIHOOD_COLORS: Record<string, string> = {
  high: "#16A34A",
  medium: "#F59E0B",
  low: "#EF4444",
};

interface PickupLikelihoodChipProps {
  options: string[];
  selected: string[];
  onChange: (values: string[]) => void;
}

export function PickupLikelihoodChip({
  options,
  selected,
  onChange,
}: PickupLikelihoodChipProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleToggle = (value: string) => {
    const next = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];
    onChange(next);
  };

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.75,
          borderRadius: 1,
          border: "0.3px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          px: 1.125,
          py: 0.625,
          boxShadow: (theme) =>
            `2px 2px 6px 0 ${theme.palette.mode === "dark" ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.04)"}`,
          "&:hover": { bgcolor: "action.hover" },
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ whiteSpace: "nowrap", fontSize: "0.75rem" }}
        >
          Pickup Likelihood
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.25 }}>
          {selected.map((level) => (
            <Box
              key={level}
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: LIKELIHOOD_COLORS[level] ?? "text.secondary",
              }}
            />
          ))}
        </Box>

        <KeyboardArrowDownIcon
          sx={{ fontSize: 14, color: "text.secondary" }}
        />
      </ButtonBase>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5,
              minWidth: 180,
              borderRadius: 1.5,
              border: 1,
              borderColor: "divider",
            },
          },
        }}
      >
        {options.map((opt) => (
          <MenuItem
            key={opt}
            onClick={() => handleToggle(opt)}
            sx={{ fontSize: "0.875rem" }}
          >
            <Checkbox
              size="small"
              checked={selected.includes(opt)}
              sx={{ p: 0, mr: 1 }}
            />
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                bgcolor: LIKELIHOOD_COLORS[opt] ?? "text.disabled",
                mr: 1,
              }}
            />
            <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
              {opt}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
