import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMurakumoCell = defineObject({
  apiName: "MurakumoCell",
  displayName: "Murakumo Cell",
  pluralDisplayName: "Murakumo Cells",
  description: "A single cell in the Murakumo planner that declares its legacy-cell identity, phase, required collections, and attestation gates.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    legacyCell: str(),
    phase: str(),
    requiredGates: str(),
    collections: str(),
    murakumoNodeId: str(),
    lastEvaluatedAt: ts(),
    invocationId: str(),
    gateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Node",
  pluralDisplayName: "Murakumo Nodes",
  description: "A registered node in the Murakumo mesh that hosts or routes cell invocations.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    didIdentifier: str(),
    registrationTimestamp: ts(),
    active: bool(),
    assignedCells: int(),
    storageProfile: str(),
    cellId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellInvocation = defineObject({
  apiName: "CellInvocation",
  displayName: "Cell Invocation",
  pluralDisplayName: "Cell Invocations",
  description: "A request to execute a specific Murakumo cell, evaluated against attestation gates before any effects are emitted.",
  primaryKeyPropertyApiName: "invocationId",
  titlePropertyApiName: "invocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    invocationId: str(),
    cellId: str(),
    invocationTimestamp: ts(),
    gatesSatisfied: bool(),
    missingGateCount: int(),
    plannedEffectCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A required attestation that must be present before a cell invocation can emit effects.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    requiredForCells: str(),
    attestationDigest: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    invocationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPutRecordEffect = defineObject({
  apiName: "PutRecordEffect",
  displayName: "Put Record Effect",
  pluralDisplayName: "Put Record Effects",
  description: "A planned :mst/put-record effect that would be emitted if a cell invocation passes all attestation gates.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    invocationId: str(),
    targetCollection: str(),
    recordKey: str(),
    effectDigest: str(),
    emitted: bool(),
    emittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellBelongsToNode = defineLink({
  apiName: "cellBelongsToNode",
  one: {
    object: objMurakumoCell,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoNode,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkInvocationTargetsCell = defineLink({
  apiName: "invocationTargetsCell",
  one: {
    object: objCellInvocation,
    metadata: {
      apiName: "invocations",
      displayName: "invocations",
      pluralDisplayName: "invocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCell,
    metadata: {
      apiName: "cell",
      displayName: "cell",
      pluralDisplayName: "cell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkInvocationRequiresGate = defineLink({
  apiName: "invocationRequiresGate",
  one: {
    object: objCellInvocation,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "invocation",
      displayName: "invocation",
      pluralDisplayName: "invocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkInvocationProducesEffect = defineLink({
  apiName: "invocationProducesEffect",
  one: {
    object: objCellInvocation,
    metadata: {
      apiName: "effects",
      displayName: "effects",
      pluralDisplayName: "effects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPutRecordEffect,
    metadata: {
      apiName: "invocation",
      displayName: "invocation",
      pluralDisplayName: "invocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkGateRequiredByCell = defineLink({
  apiName: "gateRequiredByCell",
  one: {
    object: objAttestationGate,
    metadata: {
      apiName: "requiredByCells",
      displayName: "requiredByCells",
      pluralDisplayName: "requiredByCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCell,
    metadata: {
      apiName: "gate",
      displayName: "gate",
      pluralDisplayName: "gate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "murakumoIntelActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "murakumoIntelActorGovernedRecords",
      displayName: "murakumoIntelActorGovernedRecords",
      pluralDisplayName: "murakumoIntelActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "murakumoIntelActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "murakumoIntelActorDomainItems",
      displayName: "murakumoIntelActorDomainItems",
      pluralDisplayName: "murakumoIntelActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMurakumoNode = defineCreateObjectAction({
  objectType: objMurakumoNode,
  apiName: "register-murakumo-node",
  displayName: "Register Murakumo Node",
  description: "Registers a new node in the Murakumo mesh with its DID identifier and storage profile.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    didIdentifier: reqStr(),
    registrationTimestamp: reqTs(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCellGates = defineCreateObjectAction({
  objectType: objCellInvocation,
  apiName: "evaluate-cell-gates",
  displayName: "Evaluate Cell Gates",
  description: "Evaluates all required attestation gates for a cell invocation and updates the gatesSatisfied and missingGateCount fields.",
  status: "active",
  parameterConfiguration: {
    invocationId: reqStr(),
    cellId: reqStr(),
    invocationTimestamp: reqTs(),
    gatesSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitPlannedEffects = defineCreateObjectAction({
  objectType: objPutRecordEffect,
  apiName: "emit-planned-effects",
  displayName: "Emit Planned Effects",
  description: "Marks all planned put-record effects for an invocation as emitted, but only if all attestation gates are satisfied.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    invocationId: reqStr(),
    targetCollection: reqStr(),
    recordKey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDenyInvocation = defineCreateObjectAction({
  objectType: objCellInvocation,
  apiName: "deny-invocation",
  displayName: "Deny Invocation",
  description: "Explicitly denies a cell invocation, preventing any effects from being emitted regardless of gate status.",
  status: "active",
  parameterConfiguration: {
    invocationId: reqStr(),
    cellId: reqStr(),
    invocationTimestamp: reqTs(),
    gatesSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReassignCellNode = defineCreateObjectAction({
  objectType: objMurakumoCell,
  apiName: "reassign-cell-node",
  displayName: "Reassign Cell Node",
  description: "Reassigns a cell from one Murakumo node to another, updating the murakumoNodeId foreign key.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    legacyCell: reqStr(),
    phase: reqStr(),
    requiredGates: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
