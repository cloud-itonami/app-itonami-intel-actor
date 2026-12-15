import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-intel-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMurakumoCell = defineObject({
  apiName: "MurakumoCell",
  displayName: "Murakumo Cell",
  pluralDisplayName: "Murakumo Cells",
  description: "A single cell in the Murakumo node mesh that declares legacy-cell identity, phase, node assignment, collections, and required attestation gates.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    legacyCellRef: str(),
    phase: str(),
    murakumoNode: str(),
    collectionCount: int(),
    requiredGateCount: int(),
    isActive: bool(),
    invocationId: str(),
    effectId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A required attestation gate that must be satisfied before any put-record effect is emitted by a cell.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateKey: str(),
    gateDescription: str(),
    isSatisfied: bool(),
    satisfiedAt: ts(),
    satisfactionSource: str(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPutRecordEffect = defineObject({
  apiName: "PutRecordEffect",
  displayName: "Put-Record Effect",
  pluralDisplayName: "Put-Record Effects",
  description: "A single :mst/put-record effect emitted by the planner for a declared collection, stamped with cell and invocation context.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    collectionName: str(),
    recordPayload: str(),
    isEmitted: bool(),
    emittedAt: ts(),
    refusalReason: str(),
    invocationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellInvocation = defineObject({
  apiName: "CellInvocation",
  displayName: "Cell Invocation",
  pluralDisplayName: "Cell Invocations",
  description: "A single invocation of a Murakumo cell, carrying the attestation map and triggering gate evaluation and effect planning.",
  primaryKeyPropertyApiName: "invocationId",
  titlePropertyApiName: "invocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    invocationId: str(),
    invokedAt: ts(),
    attestationMap: str(),
    missingGateCount: int(),
    isDenied: bool(),
    effectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Node",
  pluralDisplayName: "Murakumo Nodes",
  description: "A node in the Murakumo mesh that hosts and executes cells, identified by the actor's DID context.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeLabel: str(),
    didContext: str(),
    cellCapacity: int(),
    currentCellCount: int(),
    isOperational: bool(),
    lastHeartbeatAt: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellAssignedToNode = defineLink({
  apiName: "cellAssignedToNode",
  one: {
    object: objMurakumoCell,
    metadata: {
      apiName: "hostedCells",
      displayName: "hostedCells",
      pluralDisplayName: "hostedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoNode,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkCellRequiresGate = defineLink({
  apiName: "cellRequiresGate",
  one: {
    object: objMurakumoCell,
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
      apiName: "requiredByCells",
      displayName: "requiredByCells",
      pluralDisplayName: "requiredByCells",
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
      apiName: "targetCell",
      displayName: "targetCell",
      pluralDisplayName: "targetCell",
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
      apiName: "plannedEffects",
      displayName: "plannedEffects",
      pluralDisplayName: "plannedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPutRecordEffect,
    metadata: {
      apiName: "originatingInvocation",
      displayName: "originatingInvocation",
      pluralDisplayName: "originatingInvocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkEffectTargetsCollection = defineLink({
  apiName: "effectTargetsCollection",
  one: {
    object: objPutRecordEffect,
    metadata: {
      apiName: "collectionEffects",
      displayName: "collectionEffects",
      pluralDisplayName: "collectionEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCell,
    metadata: {
      apiName: "declaringCell",
      displayName: "declaringCell",
      pluralDisplayName: "declaringCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "effectId",
});

export const actionEvaluateCellGates = defineCreateObjectAction({
  objectType: objMurakumoCell,
  apiName: "evaluate-cell-gates",
  displayName: "Evaluate Cell Gates",
  description: "Re-evaluates all required attestation gates for a cell against the current attestation map, updating isSatisfied and satisfiedAt on linked gates.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    legacyCellRef: reqStr(),
    phase: reqStr(),
    murakumoNode: reqStr(),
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
  description: "Marks an invocation as denied when one or more required attestation gates are missing, preventing any put-record effects from being emitted.",
  status: "active",
  parameterConfiguration: {
    invocationId: reqStr(),
    invokedAt: reqTs(),
    attestationMap: reqStr(),
    missingGateCount: reqInt(),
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
  description: "Transitions all planned put-record effects for an invocation to emitted state, stamping emittedAt, only when every required gate is satisfied.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    collectionName: reqStr(),
    recordPayload: reqStr(),
    isEmitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMurakumoNode = defineCreateObjectAction({
  objectType: objMurakumoNode,
  apiName: "register-murakumo-node",
  displayName: "Register Murakumo Node",
  description: "Registers or updates a Murakumo node in the mesh, setting operational status and DID context for cell assignment.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeLabel: reqStr(),
    didContext: reqStr(),
    cellCapacity: reqInt(),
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
  displayName: "Reassign Cell to Node",
  description: "Reassigns a cell from one Murakumo node to another, updating the murakumoNode property and node-to-cell link relationships.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    legacyCellRef: reqStr(),
    phase: reqStr(),
    murakumoNode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
