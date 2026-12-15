import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitPlannedEffects {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionName: {
      displayName: 'CollectionName';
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
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isEmitted: {
      displayName: 'IsEmitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordPayload: {
      displayName: 'RecordPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusalReason: {
      displayName: 'RefusalReason';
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
   * Transitions all planned put-record effects for an invocation to emitted state, stamping emittedAt, only when every required gate is satisfied.
   */
  export interface Params {
    readonly collectionName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isEmitted: ActionParam.PrimitiveType<'boolean'>;

    readonly recordPayload: ActionParam.PrimitiveType<'string'>;

    readonly refusalReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions all planned put-record effects for an invocation to emitted state, stamping emittedAt, only when every required gate is satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitPlannedEffects.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitPlannedEffects.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions all planned put-record effects for an invocation to emitted state, stamping emittedAt, only when every required gate is satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} collectionName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [invocationId]
 * @param {ActionParam.PrimitiveType<"boolean">} isEmitted
 * @param {ActionParam.PrimitiveType<"string">} recordPayload
 * @param {ActionParam.PrimitiveType<"string">} [refusalReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitPlannedEffects extends ActionDefinition<emitPlannedEffects.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitPlannedEffects';
    description: 'Transitions all planned put-record effects for an invocation to emitted state, stamping emittedAt, only when every required gate is satisfied.';
    displayName: 'Emit Planned Effects';
    modifiedEntities: {
      PutRecordEffect: {
        created: true;
        modified: false;
      };
    };
    parameters: emitPlannedEffects.ParamsDefinition;
    rid: 'ri.action.emit-planned-effects';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-planned-effects';

    signatures: emitPlannedEffects.Signatures;
  };
  apiName: 'emitPlannedEffects';
  type: 'action';
  unsanitizedApiName: 'emit-planned-effects';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitPlannedEffects: emitPlannedEffects = {
  apiName: 'emitPlannedEffects',
  type: 'action',
  unsanitizedApiName: 'emit-planned-effects',
  osdkMetadata: $osdkMetadata,
};
