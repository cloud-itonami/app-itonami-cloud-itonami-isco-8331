import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    terminationTimestamp: {
      displayName: 'TerminationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalPassengers: {
      displayName: 'TotalPassengers';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tripStatus: {
      displayName: 'TripStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Creates a new TripRecord in planned status, linking the assigned driver credential and vehicle, and triggering the governor pipeline for approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly terminationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalPassengers?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tripStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new TripRecord in planned status, linking the assigned driver credential and vehicle, and triggering the governor pipeline for approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new TripRecord in planned status, linking the assigned driver credential and vehicle, and triggering the governor pipeline for approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTimestamp
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [terminationTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} [totalPassengers]
 * @param {ActionParam.PrimitiveType<"string">} [tripStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleId
 */
export interface initiateTrip extends ActionDefinition<initiateTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateTrip';
    description: 'Creates a new TripRecord in planned status, linking the assigned driver credential and vehicle, and triggering the governor pipeline for approval.';
    displayName: 'Initiate Trip';
    modifiedEntities: {
      TripRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateTrip.ParamsDefinition;
    rid: 'ri.action.initiate-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-trip';

    signatures: initiateTrip.Signatures;
  };
  apiName: 'initiateTrip';
  type: 'action';
  unsanitizedApiName: 'initiate-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateTrip: initiateTrip = {
  apiName: 'initiateTrip',
  type: 'action',
  unsanitizedApiName: 'initiate-trip',
  osdkMetadata: $osdkMetadata,
};
