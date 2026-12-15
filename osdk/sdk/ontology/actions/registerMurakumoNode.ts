import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMurakumoNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellCapacity: {
      displayName: 'CellCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentCellCount: {
      displayName: 'CurrentCellCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    didContext: {
      displayName: 'DidContext';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeatAt: {
      displayName: 'LastHeartbeatAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeLabel: {
      displayName: 'NodeLabel';
      multiplicity: false;
      nullable: false;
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
   * Registers or updates a Murakumo node in the mesh, setting operational status and DID context for cell assignment.
   */
  export interface Params {
    readonly cellCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentCellCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly didContext: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeatAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly nodeLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates a Murakumo node in the mesh, setting operational status and DID context for cell assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMurakumoNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMurakumoNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates a Murakumo node in the mesh, setting operational status and DID context for cell assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cellCapacity
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [currentCellCount]
 * @param {ActionParam.PrimitiveType<"string">} didContext
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeatAt]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} nodeLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMurakumoNode extends ActionDefinition<registerMurakumoNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMurakumoNode';
    description: 'Registers or updates a Murakumo node in the mesh, setting operational status and DID context for cell assignment.';
    displayName: 'Register Murakumo Node';
    modifiedEntities: {
      MurakumoNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMurakumoNode.ParamsDefinition;
    rid: 'ri.action.register-murakumo-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-murakumo-node';

    signatures: registerMurakumoNode.Signatures;
  };
  apiName: 'registerMurakumoNode';
  type: 'action';
  unsanitizedApiName: 'register-murakumo-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMurakumoNode: registerMurakumoNode = {
  apiName: 'registerMurakumoNode',
  type: 'action',
  unsanitizedApiName: 'register-murakumo-node',
  osdkMetadata: $osdkMetadata,
};
