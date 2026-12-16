import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFormulaDefinition = defineObject({
  apiName: "FormulaDefinition",
  displayName: "Formula Definition",
  pluralDisplayName: "Formula Definitions",
  description: "A Homebrew formula specification that describes how to build and install the kotoba CLI from source or prebuilt bottles.",
  primaryKeyPropertyApiName: "formulaId",
  titlePropertyApiName: "formulaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    formulaId: str(),
    formulaPath: str(),
    version: str(),
    licenseType: str(),
    isBottleEnabled: bool(),
    lastUpdated: ts(),
    tapId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTapRepository = defineObject({
  apiName: "TapRepository",
  displayName: "Tap Repository",
  pluralDisplayName: "Tap Repositorys",
  description: "A GitHub repository serving as a Homebrew tap, governing formula discovery and trust relationships.",
  primaryKeyPropertyApiName: "tapId",
  titlePropertyApiName: "tapId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tapId: str(),
    fullName: str(),
    isTrusted: bool(),
    starCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBottleArtifact = defineObject({
  apiName: "BottleArtifact",
  displayName: "Bottle Artifact",
  pluralDisplayName: "Bottle Artifacts",
  description: "A prebuilt binary distribution of the kotoba CLI for a specific platform and version, published via GitHub Releases.",
  primaryKeyPropertyApiName: "bottleId",
  titlePropertyApiName: "bottleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bottleId: str(),
    platform: str(),
    version: str(),
    sha256: str(),
    isPublished: bool(),
    buildTimestamp: ts(),
    formulaId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustVerification = defineObject({
  apiName: "TrustVerification",
  displayName: "Trust Verification",
  pluralDisplayName: "Trust Verifications",
  description: "A record of trust attestation for a tap installation, required by Homebrew 6+ before loading formulas.",
  primaryKeyPropertyApiName: "trustId",
  titlePropertyApiName: "trustId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trustId: str(),
    tapId: str(),
    verifiedBy: str(),
    verifiedAt: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCliContract = defineObject({
  apiName: "CliContract",
  displayName: "CLI Contract",
  pluralDisplayName: "CLI Contracts",
  description: "A validated contract specification ensuring the kotoba CLI surface matches expected command signatures and output formats.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractKind: str(),
    commandCount: int(),
    isCompliant: bool(),
    lastValidated: ts(),
    formulaId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDerivation = defineObject({
  apiName: "DidDerivation",
  displayName: "DID Derivation",
  pluralDisplayName: "DID Derivations",
  description: "A record of a Decentralized Identifier derivation from a 32-byte hex seed using kotoba's did-derive command.",
  primaryKeyPropertyApiName: "derivationId",
  titlePropertyApiName: "derivationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    derivationId: str(),
    seedHex: str(),
    derivedDid: str(),
    derivedAt: ts(),
    contractId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTapContainsFormula = defineLink({
  apiName: "tapContainsFormula",
  one: {
    object: objTapRepository,
    metadata: {
      apiName: "formulas",
      displayName: "formulas",
      pluralDisplayName: "formulas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "tap",
      displayName: "tap",
      pluralDisplayName: "tap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tapId",
});

export const linkFormulaProducesBottle = defineLink({
  apiName: "formulaProducesBottle",
  one: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "bottles",
      displayName: "bottles",
      pluralDisplayName: "bottles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBottleArtifact,
    metadata: {
      apiName: "formula",
      displayName: "formula",
      pluralDisplayName: "formula",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "formulaId",
});

export const linkTapRequiresTrust = defineLink({
  apiName: "tapRequiresTrust",
  one: {
    object: objTapRepository,
    metadata: {
      apiName: "trustRecords",
      displayName: "trustRecords",
      pluralDisplayName: "trustRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrustVerification,
    metadata: {
      apiName: "tap",
      displayName: "tap",
      pluralDisplayName: "tap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tapId",
});

export const linkFormulaValidatedByContract = defineLink({
  apiName: "formulaValidatedByContract",
  one: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "contracts",
      displayName: "contracts",
      pluralDisplayName: "contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCliContract,
    metadata: {
      apiName: "formula",
      displayName: "formula",
      pluralDisplayName: "formula",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "formulaId",
});

export const linkContractEnablesDerivation = defineLink({
  apiName: "contractEnablesDerivation",
  one: {
    object: objCliContract,
    metadata: {
      apiName: "derivations",
      displayName: "derivations",
      pluralDisplayName: "derivations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidDerivation,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaTapDistributionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaTapDistributionGovernedRecords",
      displayName: "kotobaTapDistributionGovernedRecords",
      pluralDisplayName: "kotobaTapDistributionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobaTapDistributionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaTapDistributionDomainItems",
      displayName: "kotobaTapDistributionDomainItems",
      pluralDisplayName: "kotobaTapDistributionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishBottle = defineCreateObjectAction({
  objectType: objBottleArtifact,
  apiName: "publish-bottle",
  displayName: "Publish Bottle",
  description: "Mark a bottle artifact as published and trigger CI validation of its checksum against the formula definition.",
  status: "active",
  parameterConfiguration: {
    bottleId: reqStr(),
    platform: reqStr(),
    version: reqStr(),
    sha256: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTapTrust = defineCreateObjectAction({
  objectType: objTrustVerification,
  apiName: "verify-tap-trust",
  displayName: "Verify Tap Trust",
  description: "Record a new trust verification event for a tap, updating the tap's isTrusted status.",
  status: "active",
  parameterConfiguration: {
    trustId: reqStr(),
    tapId: reqStr(),
    verifiedBy: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCliContract = defineCreateObjectAction({
  objectType: objCliContract,
  apiName: "validate-cli-contract",
  displayName: "Validate CLI Contract",
  description: "Run kotoba check --kind cli-contract --json and update compliance status and lastValidated timestamp.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractKind: reqStr(),
    commandCount: reqInt(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveDidKey = defineCreateObjectAction({
  objectType: objDidDerivation,
  apiName: "derive-did-key",
  displayName: "Derive DID Key",
  description: "Execute kotoba did-derive with a provided seed and record the resulting did:key identifier.",
  status: "active",
  parameterConfiguration: {
    derivationId: reqStr(),
    seedHex: reqStr(),
    derivedDid: reqStr(),
    derivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFormulaVersion = defineCreateObjectAction({
  objectType: objFormulaDefinition,
  apiName: "update-formula-version",
  displayName: "Update Formula Version",
  description: "Bump the formula version and invalidate associated bottle artifacts that no longer match.",
  status: "active",
  parameterConfiguration: {
    formulaId: reqStr(),
    formulaPath: reqStr(),
    version: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
