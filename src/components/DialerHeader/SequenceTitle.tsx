import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import type { SequenceOption, DialerStats } from "./types";

interface SequenceTitleProps {
  sequences: SequenceOption[];
  selectedSequenceId: string;
  onSequenceChange: (id: string) => void;
}

export function SequenceTitle({
  sequences,
  selectedSequenceId,
  onSequenceChange,
}: SequenceTitleProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const selected = sequences.find((s) => s.id === selectedSequenceId);

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchorEl(e.currentTarget)}
        disableRipple
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          borderRadius: 1,
          px: 0.5,
          py: 0.25,
          "&:hover": { bgcolor: "action.hover" },
        }}
      >
        <Typography
          variant="h4"
          color="text.primary"
          sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
        >
          {selected?.label ?? "All Sequence Tasks"}
        </Typography>
        <KeyboardArrowDownIcon
          sx={{ fontSize: 20, color: "text.secondary", ml: -0.25 }}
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
              minWidth: 240,
              borderRadius: 1.5,
              border: 1,
              borderColor: "divider",
            },
          },
        }}
      >
        {sequences.map((seq) => (
          <MenuItem
            key={seq.id}
            selected={seq.id === selectedSequenceId}
            onClick={() => {
              onSequenceChange(seq.id);
              setAnchorEl(null);
            }}
            sx={{ fontSize: "0.875rem" }}
          >
            {seq.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

interface StatsBarProps {
  stats: DialerStats;
  onRefresh: () => void;
}

export function StatsBar({ stats, onRefresh }: StatsBarProps) {
  const items = [
    {
      icon: <TaskAltOutlinedIcon sx={{ fontSize: 16 }} />,
      value: stats.tasks,
      label: "Tasks",
    },
    {
      icon: <PhoneOutlinedIcon sx={{ fontSize: 16 }} />,
      value: stats.calls,
      label: "Calls",
    },
    {
      icon: <VisibilityOffOutlinedIcon sx={{ fontSize: 16 }} />,
      value: stats.prospects,
      label: "Hidden",
    },
  ];

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: 2 }}>
      {items.map((item) => (
        <Tooltip key={item.label} title={item.label}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              color: "text.secondary",
            }}
          >
            {item.icon}
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              {item.value}
            </Typography>
          </Box>
        </Tooltip>
      ))}

      <Tooltip title={`Last refreshed ${stats.lastRefreshed}`}>
        <IconButton
          size="small"
          onClick={onRefresh}
          sx={{ color: "text.secondary", ml: 0.5, p: 0.5 }}
        >
          <RefreshIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
      <Typography variant="caption" color="text.secondary" sx={{ ml: -0.5 }}>
        {stats.lastRefreshed}
      </Typography>
    </Box>
  );
}
