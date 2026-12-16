export const REPO_FULL_NAME = "cloud-itonami/app-itonami-intel-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.murakumointelactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIntelActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Intel Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "A deny-by-default planner ontology that models cell invocations, attestation gates, Murakumo nodes, and put-record effects for the Intel actor boundary." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "murakumoIntelActorToRepositoryAnchor",
    "fromObject": "MurakumoCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "murakumoIntelActorToCanonicalParent",
    "fromObject": "MurakumoCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/murakumo-intel-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MurakumoCell": "cellId",
  "MurakumoNode": "nodeId",
  "CellInvocation": "invocationId",
  "AttestationGate": "gateId",
  "PutRecordEffect": "effectId"
} as const;
export const ACTION_BINDINGS = {
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "nodeId"
  },
  "evaluate-cell-gates": {
    "objectType": "CellInvocation",
    "primaryKey": "invocationId"
  },
  "emit-planned-effects": {
    "objectType": "PutRecordEffect",
    "primaryKey": "effectId"
  },
  "deny-invocation": {
    "objectType": "CellInvocation",
    "primaryKey": "invocationId"
  },
  "reassign-cell-node": {
    "objectType": "MurakumoCell",
    "primaryKey": "cellId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
