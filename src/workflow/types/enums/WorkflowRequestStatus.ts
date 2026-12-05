/**
 * Workflow talebinin (Request) genel yaşam döngüsü.
 */
export enum WorkflowRequestStatus {
  /**
   * Yeni oluşturuldu.
   */
  Pending = 1,

  /**
   * Kullanıcı görevlerin bir kısmını tamamladı.
   */
  InProgress = 2,

  /**
   * Tüm görevler tamamlandı.
   */
  Completed = 3,

  /**
   * Talep iptal edildi.
   */
  Cancelled = 4,
}