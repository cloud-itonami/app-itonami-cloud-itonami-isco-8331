export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8331" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-833-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.passengertransportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8331" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Passenger Transport Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 8331 bus-and-tram driver practice where a robotics inspection robot and boarding-log system manage pre-trip vehicle inspections, passenger counts, and trip records und" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/passenger-transport-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleInspectionRecord": "entityId",
  "BoardingLogEntry": "entityId",
  "TripRecord": "entityId",
  "DriverCredential": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-pre-trip-inspection": {
    "objectType": "VehicleInspectionRecord",
    "primaryKey": "entityId"
  },
  "log-boarding-event": {
    "objectType": "BoardingLogEntry",
    "primaryKey": "entityId"
  },
  "initiate-trip": {
    "objectType": "TripRecord",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "renew-driver-credential": {
    "objectType": "DriverCredential",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
