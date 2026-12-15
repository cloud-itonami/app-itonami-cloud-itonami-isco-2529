import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace monitorNetworkNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ipAddress: {
      displayName: 'IpAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadAverage: {
      displayName: 'LoadAverage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeType: {
      displayName: 'NodeType';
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
    uptimeSeconds: {
      displayName: 'UptimeSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Enables or updates active monitoring for a network topology node, refreshing heartbeat timestamps and load metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipAddress: ActionParam.PrimitiveType<'string'>;

    readonly isMonitored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadAverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or updates active monitoring for a network topology node, refreshing heartbeat timestamps and load metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: monitorNetworkNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<monitorNetworkNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or updates active monitoring for a network topology node, refreshing heartbeat timestamps and load metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipAddress
 * @param {ActionParam.PrimitiveType<"boolean">} [isMonitored]
 * @param {ActionParam.PrimitiveType<"double">} [loadAverage]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [uptimeSeconds]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface monitorNetworkNode extends ActionDefinition<monitorNetworkNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'monitorNetworkNode';
    description: 'Enables or updates active monitoring for a network topology node, refreshing heartbeat timestamps and load metrics.';
    displayName: 'Monitor Network Node';
    modifiedEntities: {
      NetworkTopologyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: monitorNetworkNode.ParamsDefinition;
    rid: 'ri.action.monitor-network-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'monitor-network-node';

    signatures: monitorNetworkNode.Signatures;
  };
  apiName: 'monitorNetworkNode';
  type: 'action';
  unsanitizedApiName: 'monitor-network-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const monitorNetworkNode: monitorNetworkNode = {
  apiName: 'monitorNetworkNode',
  type: 'action',
  unsanitizedApiName: 'monitor-network-node',
  osdkMetadata: $osdkMetadata,
};
