import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPreTripInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brakePressureResult: {
      displayName: 'BrakePressureResult';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionPassed: {
      displayName: 'InspectionPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tirePressureResult: {
      displayName: 'TirePressureResult';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vehicleId: {
      displayName: 'VehicleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new VehicleInspectionRecord from the inspection robot's pre-trip check results, validating brake and tire pressure thresholds before allowing the trip to proceed.
   */
  export interface Params {
    readonly brakePressureResult: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly inspectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tirePressureResult?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new VehicleInspectionRecord from the inspection robot's pre-trip check results, validating brake and tire pressure thresholds before allowing the trip to proceed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPreTripInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPreTripInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new VehicleInspectionRecord from the inspection robot's pre-trip check results, validating brake and tire pressure thresholds before allowing the trip to proceed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} brakePressureResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [inspectionPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"double">} [tirePressureResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleId
 */
export interface registerPreTripInspection extends ActionDefinition<registerPreTripInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPreTripInspection';
    description: "Creates a new VehicleInspectionRecord from the inspection robot's pre-trip check results, validating brake and tire pressure thresholds before allowing the trip to proceed.";
    displayName: 'Register Pre-Trip Inspection';
    modifiedEntities: {
      VehicleInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPreTripInspection.ParamsDefinition;
    rid: 'ri.action.register-pre-trip-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-pre-trip-inspection';

    signatures: registerPreTripInspection.Signatures;
  };
  apiName: 'registerPreTripInspection';
  type: 'action';
  unsanitizedApiName: 'register-pre-trip-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPreTripInspection: registerPreTripInspection = {
  apiName: 'registerPreTripInspection',
  type: 'action',
  unsanitizedApiName: 'register-pre-trip-inspection',
  osdkMetadata: $osdkMetadata,
};
