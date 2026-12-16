import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCellGates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gatesSatisfied: {
      displayName: 'GatesSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationId: {
      displayName: 'InvocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationTimestamp: {
      displayName: 'InvocationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    missingGateCount: {
      displayName: 'MissingGateCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plannedEffectCount: {
      displayName: 'PlannedEffectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates all required attestation gates for a cell invocation and updates the gatesSatisfied and missingGateCount fields.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatesSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId: ActionParam.PrimitiveType<'string'>;

    readonly invocationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly missingGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly plannedEffectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates all required attestation gates for a cell invocation and updates the gatesSatisfied and missingGateCount fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCellGates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCellGates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates all required attestation gates for a cell invocation and updates the gatesSatisfied and missingGateCount fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gatesSatisfied
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invocationId
 * @param {ActionParam.PrimitiveType<"timestamp">} invocationTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [missingGateCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [plannedEffectCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellGates extends ActionDefinition<evaluateCellGates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellGates';
    description: 'Evaluates all required attestation gates for a cell invocation and updates the gatesSatisfied and missingGateCount fields.';
    displayName: 'Evaluate Cell Gates';
    modifiedEntities: {
      CellInvocation: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCellGates.ParamsDefinition;
    rid: 'ri.action.evaluate-cell-gates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cell-gates';

    signatures: evaluateCellGates.Signatures;
  };
  apiName: 'evaluateCellGates';
  type: 'action';
  unsanitizedApiName: 'evaluate-cell-gates';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCellGates: evaluateCellGates = {
  apiName: 'evaluateCellGates',
  type: 'action',
  unsanitizedApiName: 'evaluate-cell-gates',
  osdkMetadata: $osdkMetadata,
};
