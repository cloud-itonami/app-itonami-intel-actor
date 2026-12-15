import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace denyInvocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationMap: {
      displayName: 'AttestationMap';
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
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
    invokedAt: {
      displayName: 'InvokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDenied: {
      displayName: 'IsDenied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missingGateCount: {
      displayName: 'MissingGateCount';
      multiplicity: false;
      nullable: false;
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
   * Marks an invocation as denied when one or more required attestation gates are missing, preventing any put-record effects from being emitted.
   */
  export interface Params {
    readonly attestationMap: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId: ActionParam.PrimitiveType<'string'>;

    readonly invokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDenied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missingGateCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an invocation as denied when one or more required attestation gates are missing, preventing any put-record effects from being emitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: denyInvocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<denyInvocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an invocation as denied when one or more required attestation gates are missing, preventing any put-record effects from being emitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationMap
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [effectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invocationId
 * @param {ActionParam.PrimitiveType<"timestamp">} invokedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isDenied]
 * @param {ActionParam.PrimitiveType<"integer">} missingGateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface denyInvocation extends ActionDefinition<denyInvocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'denyInvocation';
    description: 'Marks an invocation as denied when one or more required attestation gates are missing, preventing any put-record effects from being emitted.';
    displayName: 'Deny Invocation';
    modifiedEntities: {
      CellInvocation: {
        created: true;
        modified: false;
      };
    };
    parameters: denyInvocation.ParamsDefinition;
    rid: 'ri.action.deny-invocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deny-invocation';

    signatures: denyInvocation.Signatures;
  };
  apiName: 'denyInvocation';
  type: 'action';
  unsanitizedApiName: 'deny-invocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const denyInvocation: denyInvocation = {
  apiName: 'denyInvocation',
  type: 'action',
  unsanitizedApiName: 'deny-invocation',
  osdkMetadata: $osdkMetadata,
};
