import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ButtonBase from "@mui/material/ButtonBase";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface HeaderDropdownProps<T extends { id: string; label: string }> {
  label: string;
  options: T[];
  selectedId: string;
  onSelect: (id: string) => void;
  renderSelected?: (option: T) => React.ReactNode;
  compact?: boolean;
}

export function HeaderDropdown<T extends { id: string; label: string }>({
  label,
  options,
  selectedId,
  onSelect,
  renderSelected,
  compact = false,
}: HeaderDropdownProps<T>) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const selected = options.find((o) => o.id === selectedId);

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: compact ? 0.25 : 0.75,
          borderRadius: 1,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          px: compact ? 1 : 1.5,
          py: 0.625,
          boxShadow: (theme) =>
            `2px 2px 6px 0 ${theme.palette.mode === "dark" ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.04)"}`,
          "&:hover": { bgcolor: "action.hover" },
          minHeight: 32,
        }}
      >
        {!compact && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ whiteSpace: "nowrap", mr: 0.5 }}
          >
            {label}
          </Typography>
        )}
        <Typography
          variant="body2"
          color="text.primary"
          fontWeight={600}
          sx={{ whiteSpace: "nowrap" }}
        >
          {selected && renderSelected
            ? renderSelected(selected)
            : selected?.label ?? "—"}
        </Typography>
        <KeyboardArrowDownIcon
          sx={{ fontSize: 16, color: "text.secondary", ml: -0.25 }}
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
            key={opt.id}
            selected={opt.id === selectedId}
            onClick={() => {
              onSelect(opt.id);
              setAnchorEl(null);
            }}
            sx={{ fontSize: "0.875rem" }}
          >
            {opt.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

interface CompactDropdownProps {
  label: string;
  displayValue: string;
  options: { id: string; label: string }[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function CompactDropdown({
  label,
  displayValue,
  options,
  selectedId,
  onSelect,
}: CompactDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: "0.625rem", lineHeight: 1.2, mb: 0.25 }}
        >
          {label}
        </Typography>
        <ButtonBase
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            "&:hover": { opacity: 0.8 },
          }}
        >
          <Typography variant="body2" color="text.primary" fontWeight={600}>
            {displayValue}
          </Typography>
          <KeyboardArrowDownIcon
            sx={{ fontSize: 14, color: "text.secondary" }}
          />
        </ButtonBase>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5,
              minWidth: 160,
              borderRadius: 1.5,
              border: 1,
              borderColor: "divider",
            },
          },
        }}
      >
        {options.map((opt) => (
          <MenuItem
            key={opt.id}
            selected={opt.id === selectedId}
            onClick={() => {
              onSelect(opt.id);
              setAnchorEl(null);
            }}
            sx={{ fontSize: "0.875rem" }}
          >
            {opt.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
