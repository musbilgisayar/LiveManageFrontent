/**
 * Tek bir workflow görevinin durumu.
 */
export enum WorkflowTaskStatus {
  /**
   * Henüz tamamlanmadı.
   */
  Pending = 1,

  /**
   * Tamamlandı.
   */
  Completed = 2,

  /**
   * İptal edildi.
   */
  Cancelled = 3,
}