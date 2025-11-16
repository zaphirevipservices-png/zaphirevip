export interface Service {
  name: string;
  image: string;
  desc: string;
}

export interface TranslationData {
  subtitle: string;
  welcomeKicker: string;
  heroTitle: string;
  heroDescription: string;
  privacyNotice: string;
  formKicker: string;
  formTitle: string;
  labelName: string;
  labelEmail: string;
  labelPhone: string;
  labelAddress: string;
  labelCity: string;
  labelService: string;
  labelDate: string;
  labelTime: string;
  labelMessage: string;
  labelPrivacy: string;
  formFooterNote: string;
  submitBtn: string;
  btnSelectService: string;
  modalTitle: string;
  cancelModal: string;
  confirmService: string;
  modalFooterText: string;
  footerText: string;
  languageSelector: string;
  services: Service[];
}

export type Language = 'en' | 'es';