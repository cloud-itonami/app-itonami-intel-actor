import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MurakumoCell } from './MurakumoCell.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MurakumoNode {
  export type PropertyKeys =
    | 'cellCapacity'
    | 'cellId'
    | 'createdAt'
    | 'currentCellCount'
    | 'didContext'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastHeartbeatAt'
    | 'nodeId'
    | 'nodeLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingNode: $SingleLinkAccessor<MurakumoCell>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellCapacity'
     */
    readonly cellCapacity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentCellCount'
     */
    readonly currentCellCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidContext'
     */
    readonly didContext: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHeartbeatAt'
     */
    readonly lastHeartbeatAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'NodeLabel'
     */
    readonly nodeLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MurakumoNode, MurakumoNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNode.Props = keyof MurakumoNode.Props,
  > = $Osdk.Instance<MurakumoNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNode.Props = keyof MurakumoNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoNode';
  primaryKeyApiName: 'nodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoNode.ObjectSet;
    props: MurakumoNode.Props;
    linksType: MurakumoNode.Links;
    strictProps: MurakumoNode.StrictProps;
    requiredProps: 'nodeId';
    apiName: 'MurakumoNode';
    description: "A node in the Murakumo mesh that hosts and executes cells, identified by the actor's DID context.";
    displayName: 'Murakumo Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hostingNode: $ObjectMetadata.Link<MurakumoCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'nodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellCapacity'
       */
      cellCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentCellCount'
       */
      currentCellCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidContext'
       */
      didContext: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHeartbeatAt'
       */
      lastHeartbeatAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeLabel'
       */
      nodeLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MurakumoNode';
    status: 'ACTIVE';
    titleProperty: 'nodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const MurakumoNode = {
  type: 'object',
  apiName: 'MurakumoNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MurakumoNode',
  },
} satisfies MurakumoNode & { internalDoNotUseMetadata: { rid: string } } as MurakumoNode;
