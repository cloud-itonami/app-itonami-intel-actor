export const REPO_FULL_NAME = "cloud-itonami/app-itonami-intel-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.intelactormurakumo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIntelActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Intel Actor Murakumo Ontology" as const;
export const ONTOLOGY_SUMMARY = "Deny-by-default planner ontology for the Intel actor boundary, modeling cell invocations, attestation gates, and put-record effects across the Murakumo node mesh." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/intel-actor-murakumo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MurakumoCell": "cellId",
  "AttestationGate": "gateId",
  "PutRecordEffect": "effectId",
  "CellInvocation": "invocationId",
  "MurakumoNode": "nodeId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-cell-gates": {
    "objectType": "MurakumoCell",
    "primaryKey": "cellId"
  },
  "deny-invocation": {
    "objectType": "CellInvocation",
    "primaryKey": "invocationId"
  },
  "emit-planned-effects": {
    "objectType": "PutRecordEffect",
    "primaryKey": "effectId"
  },
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "nodeId"
  },
  "reassign-cell-node": {
    "objectType": "MurakumoCell",
    "primaryKey": "cellId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
