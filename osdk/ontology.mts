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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8331 under ADR-2608130100 and ADR-0093.",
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

export const objVehicleInspectionRecord = defineObject({
  apiName: "VehicleInspectionRecord",
  displayName: "Vehicle Inspection Record",
  pluralDisplayName: "Vehicle Inspection Records",
  description: "A pre-trip mechanical and safety inspection of a passenger transport vehicle, logged by the inspection robot before each service run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleId: str(),
    inspectionTimestamp: ts(),
    brakePressureResult: dbl(),
    tirePressureResult: dbl(),
    inspectionPassed: bool(),
    robotOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoardingLogEntry = defineObject({
  apiName: "BoardingLogEntry",
  displayName: "Boarding Log Entry",
  pluralDisplayName: "Boarding Log Entrys",
  description: "A single passenger boarding or alighting event captured by the boarding-log robot during a service run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tripId: str(),
    eventTimestamp: ts(),
    passengerCount: int(),
    eventDirection: str(),
    stopCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTripRecord = defineObject({
  apiName: "TripRecord",
  displayName: "Trip Record",
  pluralDisplayName: "Trip Records",
  description: "A complete passenger transport trip from departure to termination, aggregating inspections, boarding logs, and driver assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverId: str(),
    vehicleId: str(),
    departureTimestamp: ts(),
    terminationTimestamp: ts(),
    totalPassengers: int(),
    tripStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverCredential = defineObject({
  apiName: "DriverCredential",
  displayName: "Driver Credential",
  pluralDisplayName: "Driver Credentials",
  description: "A credential record for a licensed bus or tram driver operating under the practice, including certification and regulatory status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverName: str(),
    licenseNumber: str(),
    licenseExpiryDate: ts(),
    iscoOccupationCode: str(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the PassengerTransportGovernor during the govern stage of the actor pipeline, determining whether a trip or action may proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    governorReason: str(),
    hardInvariantBreached: bool(),
    escalationRequired: bool(),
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
  description: "An immutable audit record in the practice's audit ledger, capturing state transitions and governance events for compliance and traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTripHasInspection = defineLink({
  apiName: "tripHasInspection",
  one: {
    object: objTripRecord,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleInspectionRecord,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTripHasBoardingLog = defineLink({
  apiName: "tripHasBoardingLog",
  one: {
    object: objTripRecord,
    metadata: {
      apiName: "tripRecordsViaTripHasBoardingLog",
      displayName: "tripRecordsViaTripHasBoardingLog",
      pluralDisplayName: "tripRecordsViaTripHasBoardingLog",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoardingLogEntry,
    metadata: {
      apiName: "boardingLogEntries",
      displayName: "boardingLogEntries",
      pluralDisplayName: "boardingLogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDriverAssignedToTrip = defineLink({
  apiName: "driverAssignedToTrip",
  one: {
    object: objDriverCredential,
    metadata: {
      apiName: "driverCredentials",
      displayName: "driverCredentials",
      pluralDisplayName: "driverCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidedOnTrip = defineLink({
  apiName: "governorDecidedOnTrip",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "tripRecordsRef4",
      displayName: "tripRecordsRef4",
      pluralDisplayName: "tripRecordsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerCoversEntity = defineLink({
  apiName: "auditLedgerCoversEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "tripRecordsRef5",
      displayName: "tripRecordsRef5",
      pluralDisplayName: "tripRecordsRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPreTripInspection = defineCreateObjectAction({
  objectType: objVehicleInspectionRecord,
  apiName: "register-pre-trip-inspection",
  displayName: "Register Pre-Trip Inspection",
  description: "Creates a new VehicleInspectionRecord from the inspection robot's pre-trip check results, validating brake and tire pressure thresholds before allowing the trip to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleId: reqStr(),
    inspectionTimestamp: reqTs(),
    brakePressureResult: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogBoardingEvent = defineCreateObjectAction({
  objectType: objBoardingLogEntry,
  apiName: "log-boarding-event",
  displayName: "Log Boarding Event",
  description: "Records a passenger boarding or alighting event captured by the boarding-log robot, updating the cumulative passenger count on the associated trip.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tripId: reqStr(),
    eventTimestamp: reqTs(),
    passengerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateTrip = defineCreateObjectAction({
  objectType: objTripRecord,
  apiName: "initiate-trip",
  displayName: "Initiate Trip",
  description: "Creates a new TripRecord in planned status, linking the assigned driver credential and vehicle, and triggering the governor pipeline for approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    driverId: reqStr(),
    vehicleId: reqStr(),
    departureTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Produces a GovernorDecision record from the PassengerTransportGovernor evaluation, applying hard invariants and determining approve, reject, escalate, or hold outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    governorReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable audit ledger entry recording a state transition or governance event, computing the payload hash for integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewDriverCredential = defineCreateObjectAction({
  objectType: objDriverCredential,
  apiName: "renew-driver-credential",
  displayName: "Renew Driver Credential",
  description: "Updates the license expiry date and active status of a DriverCredential after successful renewal verification, ensuring the driver remains cleared for service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    driverName: reqStr(),
    licenseNumber: reqStr(),
    licenseExpiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
