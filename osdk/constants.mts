export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tatelegaldefense" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tate Legal Defense Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a citizen legal-defense concierge actor that maps received notices and contract patterns to disclosed statutory anchors, self-submit options, and professional referrals without adjudicati" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tate-legal-defense-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberDocument": "entityId",
  "ClausePattern": "entityId",
  "Jurisdiction": "entityId",
  "ProcedureRecord": "entityId",
  "CoverageReport": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "triage-member-document": {
    "objectType": "MemberDocument",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "verify-jurisdiction-anchors": {
    "objectType": "Jurisdiction",
    "primaryKey": "entityId"
  },
  "flag-referral-required": {
    "objectType": "MemberDocument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
