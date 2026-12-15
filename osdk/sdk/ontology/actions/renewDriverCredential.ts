import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewDriverCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverName: {
      displayName: 'DriverName';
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
    iscoOccupationCode: {
      displayName: 'IscoOccupationCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    licenseExpiryDate: {
      displayName: 'LicenseExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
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
   * Updates the license expiry date and active status of a DriverCredential after successful renewal verification, ensuring the driver remains cleared for service.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoOccupationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly licenseExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the license expiry date and active status of a DriverCredential after successful renewal verification, ensuring the driver remains cleared for service.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewDriverCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewDriverCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the license expiry date and active status of a DriverCredential after successful renewal verification, ensuring the driver remains cleared for service.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [iscoOccupationCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} licenseExpiryDate
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewDriverCredential extends ActionDefinition<renewDriverCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewDriverCredential';
    description: 'Updates the license expiry date and active status of a DriverCredential after successful renewal verification, ensuring the driver remains cleared for service.';
    displayName: 'Renew Driver Credential';
    modifiedEntities: {
      DriverCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: renewDriverCredential.ParamsDefinition;
    rid: 'ri.action.renew-driver-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-driver-credential';

    signatures: renewDriverCredential.Signatures;
  };
  apiName: 'renewDriverCredential';
  type: 'action';
  unsanitizedApiName: 'renew-driver-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewDriverCredential: renewDriverCredential = {
  apiName: 'renewDriverCredential',
  type: 'action',
  unsanitizedApiName: 'renew-driver-credential',
  osdkMetadata: $osdkMetadata,
};
