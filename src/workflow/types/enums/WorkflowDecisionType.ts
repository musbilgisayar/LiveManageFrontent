/**
 * Yönetici veya sistem tarafından verilen workflow kararı.
 */
export enum WorkflowDecisionType {
  Approve = 1,

  Reject = 2,

  RequestRevision = 3,
}