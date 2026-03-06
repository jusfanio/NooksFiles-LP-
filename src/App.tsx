import { useState, useMemo, useCallback } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { lightTheme, darkTheme } from "./theme";
import { DialerHeader } from "./components/DialerHeader";
import type { DialerHeaderProps } from "./components/DialerHeader";

const SEQUENCES = [
  { id: "all", label: "All Sequence Tasks" },
  { id: "outbound", label: "Outbound Q1 Sequence" },
  { id: "inbound", label: "Inbound Follow-up" },
  { id: "renewal", label: "Renewal Outreach" },
];

const PHONES = [
  { id: "1", number: "(305) 699-3188", label: "(305) 699-3188" },
  { id: "2", number: "(415) 523-8411", label: "(415) 523-8411" },
  { id: "3", number: "(212) 555-0147", label: "(212) 555-0147" },
];

const DIALING_MODES = [
  { id: "power", label: "Power", parallelCount: undefined },
  { id: "parallel-2", label: "Parallel 2", parallelCount: 2 },
  { id: "parallel-3", label: "Parallel 3", parallelCount: 3 },
  { id: "parallel-5", label: "Parallel 5", parallelCount: 5 },
];

const PICKUP_LEVELS = ["high", "medium", "low"];

function App() {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const [selectedSeq, setSelectedSeq] = useState("all");
  const [selectedPhone, setSelectedPhone] = useState("1");
  const [selectedMode, setSelectedMode] = useState("parallel-2");
  const [selectedPickup, setSelectedPickup] = useState(["high", "medium", "low"]);
  const [viewMode, setViewMode] = useState<"columns" | "rows">("rows");
  const [isCalling, setIsCalling] = useState(false);

  const noop = useCallback(() => {}, []);

  const headerProps: DialerHeaderProps = useMemo(
    () => ({
      sequences: SEQUENCES,
      selectedSequenceId: selectedSeq,
      onSequenceChange: setSelectedSeq,

      stats: { tasks: 4, calls: 2, prospects: 22, lastRefreshed: "3d ago" },
      onRefresh: noop,

      phones: PHONES,
      selectedPhoneId: selectedPhone,
      onPhoneChange: setSelectedPhone,

      dialingModes: DIALING_MODES,
      selectedDialingModeId: selectedMode,
      onDialingModeChange: setSelectedMode,

      callbackCount: 0,
      onCallbacksClick: noop,

      enrichCount: 0,
      onEnrichClick: noop,

      onOneOffCall: noop,
      onStartCalling: () => setIsCalling((p) => !p),
      isCalling,

      onDialerViews: noop,
      onTestCall: noop,
      onSettings: noop,
      onMappingInfo: noop,

      onGroup: noop,
      onSort: noop,
      onFilter: noop,

      pickupLikelihood: PICKUP_LEVELS,
      selectedPickupLikelihood: selectedPickup,
      onPickupLikelihoodChange: setSelectedPickup,

      onColumnsToggle: () => setViewMode("columns"),
      onRowsToggle: () => setViewMode("rows"),
      viewMode,
    }),
    [selectedSeq, selectedPhone, selectedMode, selectedPickup, viewMode, isCalling, noop]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        <DialerHeader {...headerProps} />

        {/* Theme toggle for demo */}
        <Box sx={{ position: "fixed", bottom: 16, right: 16 }}>
          <IconButton
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            sx={{
              bgcolor: "background.paper",
              border: 1,
              borderColor: "divider",
              boxShadow: 2,
            }}
          >
            {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
