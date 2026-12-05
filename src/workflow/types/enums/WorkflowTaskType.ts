/**
 * Kullanıcının yerine getirmesi gereken görev tipi.
 */
export enum WorkflowTaskType {
  /**
   * Belge yükle.
   */
  UploadDocument = 1,

  /**
   * Form alanını güncelle.
   */
  UpdateField = 2,

  /**
   * Ek bilgi gir.
   */
  ProvideInformation = 3,

  /**
   * Bilgiyi onayla.
   */
  ConfirmInformation = 4,

  /**
   * Şartları kabul et.
   */
  AcceptTerms = 5,
}