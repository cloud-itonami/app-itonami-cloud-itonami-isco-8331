import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logBoardingEvent {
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
    eventDirection: {
      displayName: 'EventDirection';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stopCode: {
      displayName: 'StopCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tripId: {
      displayName: 'TripId';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a passenger boarding or alighting event captured by the boarding-log robot, updating the cumulative passenger count on the associated trip.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDirection?: ActionParam.PrimitiveType<'string'> | null;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passengerCount: ActionParam.PrimitiveType<'integer'>;

    readonly stopCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly tripId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a passenger boarding or alighting event captured by the boarding-log robot, updating the cumulative passenger count on the associated trip.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logBoardingEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logBoardingEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a passenger boarding or alighting event captured by the boarding-log robot, updating the cumulative passenger count on the associated trip.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [eventDirection]
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} passengerCount
 * @param {ActionParam.PrimitiveType<"string">} [stopCode]
 * @param {ActionParam.PrimitiveType<"string">} tripId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logBoardingEvent extends ActionDefinition<logBoardingEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logBoardingEvent';
    description: 'Records a passenger boarding or alighting event captured by the boarding-log robot, updating the cumulative passenger count on the associated trip.';
    displayName: 'Log Boarding Event';
    modifiedEntities: {
      BoardingLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logBoardingEvent.ParamsDefinition;
    rid: 'ri.action.log-boarding-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-boarding-event';

    signatures: logBoardingEvent.Signatures;
  };
  apiName: 'logBoardingEvent';
  type: 'action';
  unsanitizedApiName: 'log-boarding-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logBoardingEvent: logBoardingEvent = {
  apiName: 'logBoardingEvent',
  type: 'action',
  unsanitizedApiName: 'log-boarding-event',
  osdkMetadata: $osdkMetadata,
};
