export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-312-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.miningshiftsupervisoradmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3121" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3121 Mining Shift Supervisor Administrative Support" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for mining shift supervisor administrative workflows including shift reporting, crew coordination, maintenance scheduling, and safety flagging under Kotoba S-form actor supervi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mining-shift-supervisor-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiftReport": "entityId",
  "CrewAssignment": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-shift-status": {
    "objectType": "ShiftReport",
    "primaryKey": "entityId"
  },
  "assign-crew-task": {
    "objectType": "CrewAssignment",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
