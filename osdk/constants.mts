export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2529" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-252-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dbnetworkpracticeisco2529" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2529" as const;
export const ONTOLOGY_DISPLAY_NAME = "Database & Network Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2529 (Database and Network Professionals NEC) covering schema design, network operations, governance decisions, and audit-ledger tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/db-network-practice-isco-2529-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SchemaDesignRecord": "entityId",
  "NetworkTopologyNode": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "OperationPhaseRecord": "entityId",
  "SimulationRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-schema-normalization": {
    "objectType": "SchemaDesignRecord",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "initiate-simulation-run": {
    "objectType": "SimulationRun",
    "primaryKey": "entityId"
  },
  "monitor-network-node": {
    "objectType": "NetworkTopologyNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
