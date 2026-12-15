import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSchemaNormalization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateKeyCount: {
      displayName: 'CandidateKeyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    functionalDependencyCount: {
      displayName: 'FunctionalDependencyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    normalFormLevel: {
      displayName: 'NormalFormLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    schemaName: {
      displayName: 'SchemaName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitiveViolationCount: {
      displayName: 'TransitiveViolationCount';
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
   * Runs 3NF transitive-dependency detection on a schema design record, checking that every non-trivial FD has a superkey determinant or that all dependent attributes are part of a can
   */
  export interface Params {
    readonly candidateKeyCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly functionalDependencyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly normalFormLevel: ActionParam.PrimitiveType<'integer'>;

    readonly schemaName: ActionParam.PrimitiveType<'string'>;

    readonly transitiveViolationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs 3NF transitive-dependency detection on a schema design record, checking that every non-trivial FD has a superkey determinant or that all dependent attributes are part of a can
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSchemaNormalization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSchemaNormalization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs 3NF transitive-dependency detection on a schema design record, checking that every non-trivial FD has a superkey determinant or that all dependent attributes are part of a can
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidateKeyCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [functionalDependencyCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"integer">} normalFormLevel
 * @param {ActionParam.PrimitiveType<"string">} schemaName
 * @param {ActionParam.PrimitiveType<"integer">} [transitiveViolationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSchemaNormalization extends ActionDefinition<validateSchemaNormalization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSchemaNormalization';
    description: 'Runs 3NF transitive-dependency detection on a schema design record, checking that every non-trivial FD has a superkey determinant or that all dependent attributes are part of a can';
    displayName: 'Validate Schema Normalization';
    modifiedEntities: {
      SchemaDesignRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSchemaNormalization.ParamsDefinition;
    rid: 'ri.action.validate-schema-normalization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-schema-normalization';

    signatures: validateSchemaNormalization.Signatures;
  };
  apiName: 'validateSchemaNormalization';
  type: 'action';
  unsanitizedApiName: 'validate-schema-normalization';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSchemaNormalization: validateSchemaNormalization = {
  apiName: 'validateSchemaNormalization',
  type: 'action',
  unsanitizedApiName: 'validate-schema-normalization',
  osdkMetadata: $osdkMetadata,
};
