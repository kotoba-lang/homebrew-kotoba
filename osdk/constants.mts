export const REPO_FULL_NAME = "kotoba-lang/homebrew-kotoba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-homebrew-kotoba-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kotobatapdistribution" as const;
export const ONTOLOGY_API_NAME = "kotobaLangHomebrewKotoba" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Tap Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the Homebrew tap distribution pipeline, formula lifecycle, and trust verification for the kotoba language toolchain." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaTapDistributionToRepositoryAnchor",
    "fromObject": "FormulaDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaTapDistributionToCanonicalParent",
    "fromObject": "FormulaDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-tap-distribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FormulaDefinition": "formulaId",
  "TapRepository": "tapId",
  "BottleArtifact": "bottleId",
  "TrustVerification": "trustId",
  "CliContract": "contractId",
  "DidDerivation": "derivationId"
} as const;
export const ACTION_BINDINGS = {
  "publish-bottle": {
    "objectType": "BottleArtifact",
    "primaryKey": "bottleId"
  },
  "verify-tap-trust": {
    "objectType": "TrustVerification",
    "primaryKey": "trustId"
  },
  "validate-cli-contract": {
    "objectType": "CliContract",
    "primaryKey": "contractId"
  },
  "derive-did-key": {
    "objectType": "DidDerivation",
    "primaryKey": "derivationId"
  },
  "update-formula-version": {
    "objectType": "FormulaDefinition",
    "primaryKey": "formulaId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
