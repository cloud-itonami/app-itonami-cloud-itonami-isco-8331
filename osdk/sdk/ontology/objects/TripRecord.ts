import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleInspectionRecord } from './VehicleInspectionRecord.js';
import type { BoardingLogEntry } from './BoardingLogEntry.js';
import type { DriverCredential } from './DriverCredential.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace TripRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'departureTimestamp'
    | 'driverId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'terminationTimestamp'
    | 'totalPassengers'
    | 'tripStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleId';

  export interface Links {
    readonly tripRecords: $SingleLinkAccessor<DriverCredential>;
    readonly tripRecordsRef4: $SingleLinkAccessor<GovernorDecision>;
    readonly tripRecordsRef5: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly tripRecordsViaTripHasBoardingLog: BoardingLogEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTimestamp'
     */
    readonly departureTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TerminationTimestamp'
     */
    readonly terminationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalPassengers'
     */
    readonly totalPassengers: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripStatus'
     */
    readonly tripStatus: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VehicleId'
     */
    readonly vehicleId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TripRecord, TripRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = $Osdk.Instance<TripRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TripRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TripRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TripRecord.ObjectSet;
    props: TripRecord.Props;
    linksType: TripRecord.Links;
    strictProps: TripRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TripRecord';
    description: 'A complete passenger transport trip from departure to termination, aggregating inspections, boarding logs, and driver assignments.';
    displayName: 'Trip Record';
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
      tripRecords: $ObjectMetadata.Link<DriverCredential, false>;
      tripRecordsRef4: $ObjectMetadata.Link<GovernorDecision, false>;
      tripRecordsRef5: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      tripRecordsViaTripHasBoardingLog: $ObjectMetadata.Link<BoardingLogEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTimestamp'
       */
      departureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerminationTimestamp'
       */
      terminationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalPassengers'
       */
      totalPassengers: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripStatus'
       */
      tripStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VehicleId'
       */
      vehicleId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TripRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TripRecord = {
  type: 'object',
  apiName: 'TripRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TripRecord',
  },
} satisfies TripRecord & { internalDoNotUseMetadata: { rid: string } } as TripRecord;
