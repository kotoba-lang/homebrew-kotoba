<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/homebrew-kotoba — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-homebrew-kotoba-v1`
- **Display Name**: Kotoba Tap Distribution Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaTapDistributionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaTapDistributionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FormulaDefinition` (PK: `formulaId`) — A Homebrew formula specification that describes how to build and install the kotoba CLI from source or prebuilt bottles.
- `TapRepository` (PK: `tapId`) — A GitHub repository serving as a Homebrew tap, governing formula discovery and trust relationships.
- `BottleArtifact` (PK: `bottleId`) — A prebuilt binary distribution of the kotoba CLI for a specific platform and version, published via GitHub Releases.
- `TrustVerification` (PK: `trustId`) — A record of trust attestation for a tap installation, required by Homebrew 6+ before loading formulas.
- `CliContract` (PK: `contractId`) — A validated contract specification ensuring the kotoba CLI surface matches expected command signatures and output formats.
- `DidDerivation` (PK: `derivationId`) — A record of a Decentralized Identifier derivation from a 32-byte hex seed using kotoba's did-derive command.
