import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import Divider from "@mui/material/Divider";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import StopIcon from "@mui/icons-material/Stop";
import PhoneCallbackOutlinedIcon from "@mui/icons-material/PhoneCallbackOutlined";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import GroupWorkOutlinedIcon from "@mui/icons-material/GroupWorkOutlined";
import SortOutlinedIcon from "@mui/icons-material/SortOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import TableRowsOutlinedIcon from "@mui/icons-material/TableRowsOutlined";

import { SequenceTitle, StatsBar } from "./SequenceTitle";
import { HeaderDropdown } from "./HeaderDropdown";
import { KebabMenu } from "./KebabMenu";
import { PickupLikelihoodChip } from "./PickupLikelihoodChip";
import type { DialerHeaderProps, DialingModeOption } from "./types";

export function DialerHeader(props: DialerHeaderProps) {
  const {
    sequences,
    selectedSequenceId,
    onSequenceChange,
    stats,
    onRefresh,
    phones,
    selectedPhoneId,
    onPhoneChange,
    dialingModes,
    selectedDialingModeId,
    onDialingModeChange,
    callbackCount,
    onCallbacksClick,
    enrichCount,
    onEnrichClick,
    onOneOffCall,
    onStartCalling,
    isCalling,
    onDialerViews,
    onTestCall,
    onSettings,
    onMappingInfo,
    onGroup,
    onSort,
    onFilter,
    pickupLikelihood,
    selectedPickupLikelihood,
    onPickupLikelihoodChange,
    onColumnsToggle,
    onRowsToggle,
    viewMode,
  } = props;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        bgcolor: "background.default",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      {/* ROW 1 — Primary controls */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 3,
          py: 1.5,
          gap: 2,
          minHeight: 52,
        }}
      >
        {/* Left: Title + Stats */}
        <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
          <SequenceTitle
            sequences={sequences}
            selectedSequenceId={selectedSequenceId}
            onSequenceChange={onSequenceChange}
          />
          <StatsBar stats={stats} onRefresh={onRefresh} />
        </Box>

        {/* Spacer */}
        <Box sx={{ flex: 1 }} />

        {/* Middle: Dropdowns + Icon actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {/* Phone dropdown */}
          <HeaderDropdown
            label="Phone"
            options={phones.map((p) => ({
              id: p.id,
              label: p.label ?? p.number,
            }))}
            selectedId={selectedPhoneId}
            onSelect={onPhoneChange}
            renderSelected={(opt) => opt.label}
          />

          {/* Dialing Mode dropdown — compact, shows only the count */}
          <HeaderDropdown
            label="Dialing Mode"
            options={dialingModes.map((m) => ({
              id: m.id,
              label: m.label,
            }))}
            selectedId={selectedDialingModeId}
            onSelect={onDialingModeChange}
            renderSelected={(opt) => {
              const mode = dialingModes.find(
                (m) => m.id === opt.id
              ) as DialingModeOption;
              return mode?.parallelCount != null
                ? String(mode.parallelCount)
                : opt.label;
            }}
            compact
          />

          <Divider
            orientation="vertical"
            flexItem
            sx={{ mx: 0.5, my: 0.5 }}
          />

          {/* Callbacks */}
          <Tooltip title="Callbacks">
            <IconButton
              size="small"
              onClick={onCallbacksClick}
              sx={{
                color: "text.secondary",
                borderRadius: 1,
                p: 0.75,
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Badge
                badgeContent={callbackCount}
                color="primary"
                sx={{
                  "& .MuiBadge-badge": {
                    fontSize: "0.625rem",
                    height: 16,
                    minWidth: 16,
                  },
                }}
              >
                <PhoneCallbackOutlinedIcon sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Enrich */}
          <Tooltip title="Enrich">
            <IconButton
              size="small"
              onClick={onEnrichClick}
              sx={{
                color: "text.secondary",
                borderRadius: 1,
                p: 0.75,
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Badge
                badgeContent={enrichCount}
                color="primary"
                sx={{
                  "& .MuiBadge-badge": {
                    fontSize: "0.625rem",
                    height: 16,
                    minWidth: 16,
                  },
                }}
              >
                <AutoFixHighOutlinedIcon sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Kebab menu */}
          <KebabMenu
            onDialerViews={onDialerViews}
            onTestCall={onTestCall}
            onSettings={onSettings}
            onMappingInfo={onMappingInfo}
          />
        </Box>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.5 }} />

        {/* Right: One-Off + Start Calling */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="One-Off Call">
            <IconButton
              size="small"
              onClick={onOneOffCall}
              sx={{
                color: "text.secondary",
                borderRadius: 1,
                p: 0.75,
                border: 1,
                borderColor: "divider",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <PhoneOutlinedIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>

          <Button
            variant="contained"
            onClick={onStartCalling}
            startIcon={
              isCalling ? (
                <StopIcon sx={{ fontSize: 18 }} />
              ) : (
                <PlayArrowIcon sx={{ fontSize: 18 }} />
              )
            }
            color={isCalling ? "error" : "success"}
            sx={{
              px: 2.5,
              py: 0.75,
              fontWeight: 600,
              fontSize: "0.875rem",
              borderRadius: 1.5,
              whiteSpace: "nowrap",
              minHeight: 36,
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            {isCalling ? "Stop" : "Start Calling"}
          </Button>
        </Box>
      </Box>

      {/* ROW 2 — Secondary controls */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 3,
          py: 1,
          gap: 1,
          minHeight: 40,
          borderTop: 1,
          borderColor: "divider",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255,255,255,0.02)"
              : "rgba(0,0,0,0.01)",
        }}
      >
        {/* Left: Group, Sort, Filter, Pickup Likelihood */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <SecondaryButton
            icon={<GroupWorkOutlinedIcon sx={{ fontSize: 16 }} />}
            label="Group"
            onClick={onGroup}
          />
          <SecondaryButton
            icon={<SortOutlinedIcon sx={{ fontSize: 16 }} />}
            label="Sort"
            onClick={onSort}
          />
          <SecondaryButton
            icon={<FilterListIcon sx={{ fontSize: 16 }} />}
            label="Filter"
            onClick={onFilter}
          />

          <PickupLikelihoodChip
            options={pickupLikelihood}
            selected={selectedPickupLikelihood}
            onChange={onPickupLikelihoodChange}
          />
        </Box>

        {/* Spacer */}
        <Box sx={{ flex: 1 }} />

        {/* Right: Columns / Rows */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Tooltip title="Columns view">
            <IconButton
              size="small"
              onClick={onColumnsToggle}
              sx={{
                color:
                  viewMode === "columns" ? "primary.main" : "text.secondary",
                borderRadius: 1,
                p: 0.5,
                bgcolor:
                  viewMode === "columns" ? "action.selected" : "transparent",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <ViewColumnOutlinedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Rows view">
            <IconButton
              size="small"
              onClick={onRowsToggle}
              sx={{
                color: viewMode === "rows" ? "primary.main" : "text.secondary",
                borderRadius: 1,
                p: 0.5,
                bgcolor:
                  viewMode === "rows" ? "action.selected" : "transparent",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <TableRowsOutlinedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}

function SecondaryButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <Tooltip title={label}>
      <Box
        component="button"
        onClick={onClick}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          px: 1,
          py: 0.5,
          borderRadius: 1,
          border: "none",
          bgcolor: "transparent",
          color: "text.secondary",
          cursor: "pointer",
          fontSize: "0.8125rem",
          fontFamily: "inherit",
          fontWeight: 500,
          "&:hover": {
            bgcolor: "action.hover",
            color: "text.primary",
          },
        }}
      >
        {icon}
        <Typography variant="body2" color="inherit" fontWeight={500}>
          {label}
        </Typography>
      </Box>
    </Tooltip>
  );
}
