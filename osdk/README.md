<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tate — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tate-v1`
- **Display Name**: Tate Legal Defense Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tateLegalDefenseToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tateLegalDefenseToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MemberDocument` (PK: `entityId`) — A received legal notice, contract, or correspondence submitted by a member for triage and pattern matching.
- `ClausePattern` (PK: `entityId`) — A recognized legal clause or contract pattern used to match against member documents.
- `Jurisdiction` (PK: `entityId`) — A legal jurisdiction (state, county, or federal) with associated statutory anchors and disclosure rules.
- `ProcedureRecord` (PK: `entityId`) — A registered legal procedure or self-submission option available within a jurisdiction.
- `CoverageReport` (PK: `entityId`) — A generated report summarizing jurisdictional coverage, clause match statistics, and referral rates.
- `SocialPost` (PK: `entityId`) — A published social media post communicating coverage updates, jurisdictional changes, or concierge service announcements.
