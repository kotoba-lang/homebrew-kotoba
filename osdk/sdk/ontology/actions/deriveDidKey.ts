import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveDidKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivationId: {
      displayName: 'DerivationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    derivedAt: {
      displayName: 'DerivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedDid: {
      displayName: 'DerivedDid';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seedHex: {
      displayName: 'SeedHex';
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
   * Execute kotoba did-derive with a provided seed and record the resulting did:key identifier.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivationId: ActionParam.PrimitiveType<'string'>;

    readonly derivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedDid: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seedHex: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute kotoba did-derive with a provided seed and record the resulting did:key identifier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveDidKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveDidKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute kotoba did-derive with a provided seed and record the resulting did:key identifier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [contractId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} derivationId
 * @param {ActionParam.PrimitiveType<"timestamp">} derivedAt
 * @param {ActionParam.PrimitiveType<"string">} derivedDid
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} seedHex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveDidKey extends ActionDefinition<deriveDidKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveDidKey';
    description: 'Execute kotoba did-derive with a provided seed and record the resulting did:key identifier.';
    displayName: 'Derive DID Key';
    modifiedEntities: {
      DidDerivation: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveDidKey.ParamsDefinition;
    rid: 'ri.action.derive-did-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-did-key';

    signatures: deriveDidKey.Signatures;
  };
  apiName: 'deriveDidKey';
  type: 'action';
  unsanitizedApiName: 'derive-did-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveDidKey: deriveDidKey = {
  apiName: 'deriveDidKey',
  type: 'action',
  unsanitizedApiName: 'derive-did-key',
  osdkMetadata: $osdkMetadata,
};
