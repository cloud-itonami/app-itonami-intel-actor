import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MurakumoCell } from './MurakumoCell.js';
import type { AttestationGate } from './AttestationGate.js';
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

export namespace CellInvocation {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'cellId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gatesSatisfied'
    | 'governanceStatus'
    | 'invocationId'
    | 'invocationTimestamp'
    | 'missingGateCount'
    | 'ontologyVerificationState'
    | 'plannedEffectCount'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly effects: PutRecordEffect.ObjectSet;
    readonly invocations: MurakumoCell.ObjectSet;
    readonly requiredGates: AttestationGate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'GatesSatisfied'
     */
    readonly gatesSatisfied: $PropType['boolean'] | undefined;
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
    readonly invocationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InvocationTimestamp'
     */
    readonly invocationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissingGateCount'
     */
    readonly missingGateCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedEffectCount'
     */
    readonly plannedEffectCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CellInvocation, CellInvocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CellInvocation.Props = keyof CellInvocation.Props,
  > = $Osdk.Instance<CellInvocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CellInvocation.Props = keyof CellInvocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CellInvocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CellInvocation';
  primaryKeyApiName: 'invocationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CellInvocation.ObjectSet;
    props: CellInvocation.Props;
    linksType: CellInvocation.Links;
    strictProps: CellInvocation.StrictProps;
    requiredProps: 'invocationId';
    apiName: 'CellInvocation';
    description: 'A request to execute a specific Murakumo cell, evaluated against attestation gates before any effects are emitted.';
    displayName: 'Cell Invocation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      effects: $ObjectMetadata.Link<PutRecordEffect, true>;
      invocations: $ObjectMetadata.Link<MurakumoCell, true>;
      requiredGates: $ObjectMetadata.Link<AttestationGate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'invocationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GatesSatisfied'
       */
      gatesSatisfied: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      invocationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvocationTimestamp'
       */
      invocationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissingGateCount'
       */
      missingGateCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedEffectCount'
       */
      plannedEffectCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CellInvocation';
    status: 'ACTIVE';
    titleProperty: 'invocationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CellInvocation = {
  type: 'object',
  apiName: 'CellInvocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'invocationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CellInvocation',
  },
} satisfies CellInvocation & { internalDoNotUseMetadata: { rid: string } } as CellInvocation;
