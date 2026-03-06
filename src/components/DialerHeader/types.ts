export interface SequenceOption {
  id: string;
  label: string;
}

export interface DialerStats {
  tasks: number;
  calls: number;
  prospects: number;
  lastRefreshed: string;
}

export interface PhoneOption {
  id: string;
  number: string;
  label?: string;
}

export interface DialingModeOption {
  id: string;
  label: string;
  parallelCount?: number;
}

export interface DialerHeaderProps {
  sequences: SequenceOption[];
  selectedSequenceId: string;
  onSequenceChange: (id: string) => void;

  stats: DialerStats;
  onRefresh: () => void;

  phones: PhoneOption[];
  selectedPhoneId: string;
  onPhoneChange: (id: string) => void;

  dialingModes: DialingModeOption[];
  selectedDialingModeId: string;
  onDialingModeChange: (id: string) => void;

  callbackCount: number;
  onCallbacksClick: () => void;

  enrichCount: number;
  onEnrichClick: () => void;

  onOneOffCall: () => void;
  onStartCalling: () => void;
  isCalling: boolean;

  onDialerViews: () => void;
  onTestCall: () => void;
  onSettings: () => void;
  onMappingInfo: () => void;

  onGroup: () => void;
  onSort: () => void;
  onFilter: () => void;

  pickupLikelihood: string[];
  selectedPickupLikelihood: string[];
  onPickupLikelihoodChange: (values: string[]) => void;

  onColumnsToggle: () => void;
  onRowsToggle: () => void;
  viewMode: "columns" | "rows";
}
