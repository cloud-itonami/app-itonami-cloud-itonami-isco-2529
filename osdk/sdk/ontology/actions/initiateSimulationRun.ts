import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSimulationRun {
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
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    probeMapCount: {
      displayName: 'ProbeMapCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    simulationName: {
      displayName: 'SimulationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalDurationSeconds: {
      displayName: 'TotalDurationSeconds';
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
   * Starts a new simulation run using the physics.edn process-physics solvers, producing probe maps for measurement and validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly probeMapCount: ActionParam.PrimitiveType<'integer'>;

    readonly simulationName: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts a new simulation run using the physics.edn process-physics solvers, producing probe maps for measurement and validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSimulationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSimulationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts a new simulation run using the physics.edn process-physics solvers, producing probe maps for measurement and validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"integer">} probeMapCount
 * @param {ActionParam.PrimitiveType<"string">} simulationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [totalDurationSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSimulationRun extends ActionDefinition<initiateSimulationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSimulationRun';
    description: 'Starts a new simulation run using the physics.edn process-physics solvers, producing probe maps for measurement and validation.';
    displayName: 'Initiate Simulation Run';
    modifiedEntities: {
      SimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSimulationRun.ParamsDefinition;
    rid: 'ri.action.initiate-simulation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-simulation-run';

    signatures: initiateSimulationRun.Signatures;
  };
  apiName: 'initiateSimulationRun';
  type: 'action';
  unsanitizedApiName: 'initiate-simulation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSimulationRun: initiateSimulationRun = {
  apiName: 'initiateSimulationRun',
  type: 'action',
  unsanitizedApiName: 'initiate-simulation-run',
  osdkMetadata: $osdkMetadata,
};
