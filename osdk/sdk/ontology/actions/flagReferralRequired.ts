import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagReferralRequired {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentType: {
      displayName: 'DocumentType';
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
    isProcessed: {
      displayName: 'IsProcessed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceChannel: {
      displayName: 'SourceChannel';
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
   * Marks a member document as requiring professional referral based on high-stakes classification or jurisdictional referral rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProcessed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceChannel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a member document as requiring professional referral based on high-stakes classification or jurisdictional referral rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagReferralRequired.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagReferralRequired.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a member document as requiring professional referral based on high-stakes classification or jurisdictional referral rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProcessed]
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagReferralRequired extends ActionDefinition<flagReferralRequired.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagReferralRequired';
    description: 'Marks a member document as requiring professional referral based on high-stakes classification or jurisdictional referral rules.';
    displayName: 'Flag Referral Required';
    modifiedEntities: {
      MemberDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: flagReferralRequired.ParamsDefinition;
    rid: 'ri.action.flag-referral-required';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-referral-required';

    signatures: flagReferralRequired.Signatures;
  };
  apiName: 'flagReferralRequired';
  type: 'action';
  unsanitizedApiName: 'flag-referral-required';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagReferralRequired: flagReferralRequired = {
  apiName: 'flagReferralRequired',
  type: 'action',
  unsanitizedApiName: 'flag-referral-required',
  osdkMetadata: $osdkMetadata,
};
