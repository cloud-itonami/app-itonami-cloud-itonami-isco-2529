import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NetworkTopologyNode } from './NetworkTopologyNode.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { SimulationRun } from './SimulationRun.js';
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

export namespace SchemaDesignRecord {
  export type PropertyKeys =
    | 'candidateKeyCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'functionalDependencyCount'
    | 'governanceStatus'
    | 'lastReviewedAt'
    | 'normalFormLevel'
    | 'schemaName'
    | 'transitiveViolationCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceDecisions: $SingleLinkAccessor<GovernanceDecision>;
    readonly schemaDesign: NetworkTopologyNode.ObjectSet;
    readonly validatedSchemas: $SingleLinkAccessor<SimulationRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateKeyCount'
     */
    readonly candidateKeyCount: $PropType['integer'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FunctionalDependencyCount'
     */
    readonly functionalDependencyCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NormalFormLevel'
     */
    readonly normalFormLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaName'
     */
    readonly schemaName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransitiveViolationCount'
     */
    readonly transitiveViolationCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SchemaDesignRecord, SchemaDesignRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SchemaDesignRecord.Props = keyof SchemaDesignRecord.Props,
  > = $Osdk.Instance<SchemaDesignRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SchemaDesignRecord.Props = keyof SchemaDesignRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SchemaDesignRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SchemaDesignRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SchemaDesignRecord.ObjectSet;
    props: SchemaDesignRecord.Props;
    linksType: SchemaDesignRecord.Links;
    strictProps: SchemaDesignRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SchemaDesignRecord';
    description: 'A normalized database schema artifact with registered candidate keys and proposed functional dependencies, enforcing 3NF transitive-dependency detection.';
    displayName: 'Schema Design Record';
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
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, false>;
      schemaDesign: $ObjectMetadata.Link<NetworkTopologyNode, true>;
      validatedSchemas: $ObjectMetadata.Link<SimulationRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateKeyCount'
       */
      candidateKeyCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FunctionalDependencyCount'
       */
      functionalDependencyCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NormalFormLevel'
       */
      normalFormLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaName'
       */
      schemaName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransitiveViolationCount'
       */
      transitiveViolationCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SchemaDesignRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SchemaDesignRecord = {
  type: 'object',
  apiName: 'SchemaDesignRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SchemaDesignRecord',
  },
} satisfies SchemaDesignRecord & { internalDoNotUseMetadata: { rid: string } } as SchemaDesignRecord;
