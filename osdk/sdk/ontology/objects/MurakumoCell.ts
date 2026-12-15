import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MurakumoNode } from './MurakumoNode.js';
import type { AttestationGate } from './AttestationGate.js';
import type { CellInvocation } from './CellInvocation.js';
import type { PutRecordEffect } from './PutRecordEffect.js';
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

export namespace MurakumoCell {
  export type PropertyKeys =
    | 'cellId'
    | 'collectionCount'
    | 'createdAt'
    | 'effectId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'invocationId'
    | 'isActive'
    | 'legacyCellRef'
    | 'murakumoNode'
    | 'phase'
    | 'requiredGateCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly declaringCell: $SingleLinkAccessor<PutRecordEffect>;
    readonly hostedCells: MurakumoNode.ObjectSet;
    readonly requiredGates: AttestationGate.ObjectSet;
    readonly targetCell: $SingleLinkAccessor<CellInvocation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CollectionCount'
     */
    readonly collectionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'] | undefined;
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
     *   display name: 'InvocationId'
     */
    readonly invocationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegacyCellRef'
     */
    readonly legacyCellRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MurakumoNode'
     */
    readonly murakumoNode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Phase'
     */
    readonly phase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredGateCount'
     */
    readonly requiredGateCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MurakumoCell, MurakumoCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoCell.Props = keyof MurakumoCell.Props,
  > = $Osdk.Instance<MurakumoCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoCell.Props = keyof MurakumoCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoCell.ObjectSet;
    props: MurakumoCell.Props;
    linksType: MurakumoCell.Links;
    strictProps: MurakumoCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'MurakumoCell';
    description: 'A single cell in the Murakumo node mesh that declares legacy-cell identity, phase, node assignment, collections, and required attestation gates.';
    displayName: 'Murakumo Cell';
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
      declaringCell: $ObjectMetadata.Link<PutRecordEffect, false>;
      hostedCells: $ObjectMetadata.Link<MurakumoNode, true>;
      requiredGates: $ObjectMetadata.Link<AttestationGate, true>;
      targetCell: $ObjectMetadata.Link<CellInvocation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionCount'
       */
      collectionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InvocationId'
       */
      invocationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegacyCellRef'
       */
      legacyCellRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MurakumoNode'
       */
      murakumoNode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Phase'
       */
      phase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredGateCount'
       */
      requiredGateCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MurakumoCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const MurakumoCell = {
  type: 'object',
  apiName: 'MurakumoCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MurakumoCell',
  },
} satisfies MurakumoCell & { internalDoNotUseMetadata: { rid: string } } as MurakumoCell;
