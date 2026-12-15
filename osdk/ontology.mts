import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2529 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSchemaDesignRecord = defineObject({
  apiName: "SchemaDesignRecord",
  displayName: "Schema Design Record",
  pluralDisplayName: "Schema Design Records",
  description: "A normalized database schema artifact with registered candidate keys and proposed functional dependencies, enforcing 3NF transitive-dependency detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    normalFormLevel: int(),
    candidateKeyCount: int(),
    functionalDependencyCount: int(),
    transitiveViolationCount: int(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkTopologyNode = defineObject({
  apiName: "NetworkTopologyNode",
  displayName: "Network Topology Node",
  pluralDisplayName: "Network Topology Nodes",
  description: "A node in the managed network topology representing a server, router, switch, or endpoint under operational governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    ipAddress: str(),
    uptimeSeconds: int(),
    loadAverage: dbl(),
    isMonitored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the governor phase of the langgraph pipeline (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    confidenceScore: dbl(),
    requiresHumanApproval: bool(),
    decidedAt: ts(),
    graphPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only entry in the audit ledger recording state transitions, approvals, and governance actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    actionType: str(),
    actorIdentity: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationPhaseRecord = defineObject({
  apiName: "OperationPhaseRecord",
  displayName: "Operation Phase Record",
  pluralDisplayName: "Operation Phase Records",
  description: "A record of a single phase within the langgraph StateGraph pipeline, tracking entry, exit, and transition metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    status: str(),
    transitionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A recorded simulation execution using the physics.edn process-physics solvers, producing probe maps for measurement and validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationName: str(),
    probeMapCount: int(),
    exitCode: int(),
    totalDurationSeconds: int(),
    startedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSchemaDesignHasNode = defineLink({
  apiName: "schemaDesignHasNode",
  one: {
    object: objSchemaDesignRecord,
    metadata: {
      apiName: "schemaDesign",
      displayName: "schemaDesign",
      pluralDisplayName: "schemaDesign",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkTopologyNode,
    metadata: {
      apiName: "topologyNodes",
      displayName: "topologyNodes",
      pluralDisplayName: "topologyNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionForSchema = defineLink({
  apiName: "governanceDecisionForSchema",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "schemaDesign",
      displayName: "schemaDesign",
      pluralDisplayName: "schemaDesign",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaDesignRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionLedgerEntry = defineLink({
  apiName: "governanceDecisionLedgerEntry",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationPhaseContainsDecision = defineLink({
  apiName: "operationPhaseContainsDecision",
  one: {
    object: objOperationPhaseRecord,
    metadata: {
      apiName: "operationPhase",
      displayName: "operationPhase",
      pluralDisplayName: "operationPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunValidatesSchema = defineLink({
  apiName: "simulationRunValidatesSchema",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaDesignRecord,
    metadata: {
      apiName: "validatedSchemas",
      displayName: "validatedSchemas",
      pluralDisplayName: "validatedSchemas",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateSchemaNormalization = defineCreateObjectAction({
  objectType: objSchemaDesignRecord,
  apiName: "validate-schema-normalization",
  displayName: "Validate Schema Normalization",
  description: "Runs 3NF transitive-dependency detection on a schema design record, checking that every non-trivial FD has a superkey determinant or that all dependent attributes are part of a can",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemaName: reqStr(),
    normalFormLevel: reqInt(),
    candidateKeyCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Records human approval for a governance decision that requires a human-approval interrupt, transitioning the decision from hold to commit state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger with payload hashing and sequence numbering for integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSimulationRun = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "initiate-simulation-run",
  displayName: "Initiate Simulation Run",
  description: "Starts a new simulation run using the physics.edn process-physics solvers, producing probe maps for measurement and validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationName: reqStr(),
    probeMapCount: reqInt(),
    exitCode: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMonitorNetworkNode = defineCreateObjectAction({
  objectType: objNetworkTopologyNode,
  apiName: "monitor-network-node",
  displayName: "Monitor Network Node",
  description: "Enables or updates active monitoring for a network topology node, refreshing heartbeat timestamps and load metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    ipAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
