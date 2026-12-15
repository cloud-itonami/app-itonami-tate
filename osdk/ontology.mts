import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tate under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberDocument = defineObject({
  apiName: "MemberDocument",
  displayName: "Member Document",
  pluralDisplayName: "Member Documents",
  description: "A received legal notice, contract, or correspondence submitted by a member for triage and pattern matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    receivedAt: ts(),
    sourceChannel: str(),
    isProcessed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClausePattern = defineObject({
  apiName: "ClausePattern",
  displayName: "Clause Pattern",
  pluralDisplayName: "Clause Patterns",
  description: "A recognized legal clause or contractual provision pattern used to match against member documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patternName: str(),
    riskLevel: str(),
    statutoryAnchor: str(),
    matchCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A geographic jurisdiction (state or territory) with associated statutory disclosure rules and referral networks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    referralRequired: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureRecord = defineObject({
  apiName: "ProcedureRecord",
  displayName: "Procedure Record",
  pluralDisplayName: "Procedure Records",
  description: "A registered legal procedure or self-submit option available within a jurisdiction for a given document type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureName: str(),
    procedureType: str(),
    isSelfSubmit: bool(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing statutory coverage, clause match results, and referral recommendations for a member's document portfolio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatedAt: ts(),
    totalDocuments: int(),
    matchedPatterns: int(),
    referralCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A publicly disclosed informational post generated from coverage analysis, subject to terms scanning and jurisdictional compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    publishedAt: ts(),
    termsCleared: bool(),
    engagementScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberDocumentHasClausePattern = defineLink({
  apiName: "memberDocumentHasClausePattern",
  one: {
    object: objMemberDocument,
    metadata: {
      apiName: "matchedPatterns",
      displayName: "matchedPatterns",
      pluralDisplayName: "matchedPatterns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClausePattern,
    metadata: {
      apiName: "matchedDocuments",
      displayName: "matchedDocuments",
      pluralDisplayName: "matchedDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClausePatternBelongsToJurisdiction = defineLink({
  apiName: "clausePatternBelongsToJurisdiction",
  one: {
    object: objClausePattern,
    metadata: {
      apiName: "applicableJurisdictions",
      displayName: "applicableJurisdictions",
      pluralDisplayName: "applicableJurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "patternRecords",
      displayName: "patternRecords",
      pluralDisplayName: "patternRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionOffersProcedure = defineLink({
  apiName: "jurisdictionOffersProcedure",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "availableProcedures",
      displayName: "availableProcedures",
      pluralDisplayName: "availableProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureRecord,
    metadata: {
      apiName: "offeringJurisdiction",
      displayName: "offeringJurisdiction",
      pluralDisplayName: "offeringJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportCoversMemberDocument = defineLink({
  apiName: "coverageReportCoversMemberDocument",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "analyzedDocuments",
      displayName: "analyzedDocuments",
      pluralDisplayName: "analyzedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberDocument,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostDerivedFromCoverageReport = defineLink({
  apiName: "socialPostDerivedFromCoverageReport",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "sourceReports",
      displayName: "sourceReports",
      pluralDisplayName: "sourceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "derivedPosts",
      displayName: "derivedPosts",
      pluralDisplayName: "derivedPosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionTriageMemberDocument = defineCreateObjectAction({
  objectType: objMemberDocument,
  apiName: "triage-member-document",
  displayName: "Triage Member Document",
  description: "Initiates pattern matching and statutory anchor lookup for a newly received member document, setting isProcessed to true upon completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    receivedAt: reqTs(),
    sourceChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Produces a new coverage report by aggregating clause pattern matches, jurisdiction rules, and procedure availability across a member's document portfolio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    generatedAt: reqTs(),
    totalDocuments: reqInt(),
    matchedPatterns: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a coverage-derived informational post after verifying terms scanning compliance and jurisdictional disclosure rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    publishedAt: reqTs(),
    termsCleared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyJurisdictionAnchors = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "verify-jurisdiction-anchors",
  displayName: "Verify Jurisdiction Anchors",
  description: "Updates the lastVerifiedAt timestamp and re-validates statutory anchor references for a jurisdiction against current-law sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    referralRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagReferralRequired = defineCreateObjectAction({
  objectType: objMemberDocument,
  apiName: "flag-referral-required",
  displayName: "Flag Referral Required",
  description: "Marks a member document as requiring professional referral based on high-stakes classification or jurisdictional referral rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    receivedAt: reqTs(),
    sourceChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
