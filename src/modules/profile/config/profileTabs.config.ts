// src/modules/profile/config/profileTabs.config.ts

export type ProfileTabKey =
  | "overview"
  | "contact"
  | "preferences"
  | "security";

export type ProfileTabItem = {
  key: ProfileTabKey;
  labelKey: string;
  fallbackLabel: string;
};

export const profileTabs: ProfileTabItem[] = [
  {
    key: "overview",
    labelKey: "profile:tabs.overview",
    fallbackLabel: "Genel Bakış",
  },
  {
    key: "contact",
    labelKey: "profile:tabs.contact",
    fallbackLabel: "İletişim",
  },
  {
    key: "preferences",
    labelKey: "profile:tabs.preferences",
    fallbackLabel: "Tercihler",
  },
  {
    key: "security",
    labelKey: "profile:tabs.security",
    fallbackLabel: "Güvenlik",
  },
];