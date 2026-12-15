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
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectionCount: {
      displayName: 'CollectionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationId: {
      displayName: 'InvocationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legacyCellRef: {
      displayName: 'LegacyCellRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    murakumoNode: {
      displayName: 'MurakumoNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredGateCount: {
      displayName: 'RequiredGateCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Re-evaluates all required attestation gates for a cell against the current attestation map, updating isSatisfied and satisfiedAt on linked gates.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly collectionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legacyCellRef: ActionParam.PrimitiveType<'string'>;

    readonly murakumoNode: ActionParam.PrimitiveType<'string'>;

    readonly phase: ActionParam.PrimitiveType<'string'>;

    readonly requiredGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluates all required attestation gates for a cell against the current attestation map, updating isSatisfied and satisfiedAt on linked gates.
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
 * Re-evaluates all required attestation gates for a cell against the current attestation map, updating isSatisfied and satisfiedAt on linked gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"integer">} [collectionCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [effectId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [invocationId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} legacyCellRef
 * @param {ActionParam.PrimitiveType<"string">} murakumoNode
 * @param {ActionParam.PrimitiveType<"string">} phase
 * @param {ActionParam.PrimitiveType<"integer">} [requiredGateCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellGates extends ActionDefinition<evaluateCellGates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellGates';
    description: 'Re-evaluates all required attestation gates for a cell against the current attestation map, updating isSatisfied and satisfiedAt on linked gates.';
    displayName: 'Evaluate Cell Gates';
    modifiedEntities: {
      MurakumoCell: {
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
