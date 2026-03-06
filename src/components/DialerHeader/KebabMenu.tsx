import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ViewListOutlinedIcon from "@mui/icons-material/ViewListOutlined";
import PhoneForwardedOutlinedIcon from "@mui/icons-material/PhoneForwardedOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

interface KebabMenuProps {
  onDialerViews: () => void;
  onTestCall: () => void;
  onSettings: () => void;
  onMappingInfo: () => void;
}

export function KebabMenu({
  onDialerViews,
  onTestCall,
  onSettings,
  onMappingInfo,
}: KebabMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleClose = () => setAnchorEl(null);

  const items = [
    {
      label: "Dialer Views",
      icon: <ViewListOutlinedIcon fontSize="small" />,
      action: onDialerViews,
    },
    {
      label: "Make a test call",
      icon: <PhoneForwardedOutlinedIcon fontSize="small" />,
      action: onTestCall,
    },
    { divider: true as const },
    {
      label: "Settings",
      icon: <SettingsOutlinedIcon fontSize="small" />,
      action: onSettings,
    },
    {
      label: "Mapping info",
      icon: <InfoOutlinedIcon fontSize="small" />,
      action: onMappingInfo,
    },
  ];

  return (
    <>
      <Tooltip title="More options">
        <IconButton
          size="small"
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            color: "text.secondary",
            borderRadius: 1,
            p: 0.75,
            "&:hover": { bgcolor: "action.hover" },
          }}
        >
          <MoreVertIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5,
              minWidth: 200,
              borderRadius: 1.5,
              border: 1,
              borderColor: "divider",
            },
          },
        }}
      >
        {items.map((item, idx) =>
          "divider" in item ? (
            <Divider key={`div-${idx}`} />
          ) : (
            <MenuItem
              key={item.label}
              onClick={() => {
                item.action();
                handleClose();
              }}
              sx={{ fontSize: "0.875rem", py: 1 }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>{item.icon}</ListItemIcon>
              <ListItemText>{item.label}</ListItemText>
            </MenuItem>
          )
        )}
      </Menu>
    </>
  );
}
