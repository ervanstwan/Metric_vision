import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "ja" | "id" | "de" | "nl" | "zh";

interface Translations {
  [key: string]: {
    [K in Language]: string;
  };
}

const translations: Translations = {
  overview: { en: "Overview", ja: "概要", id: "Ringkasan", de: "Übersicht", nl: "Overzicht", zh: "概览" },
  metrics: { en: "Metrics", ja: "メトリクス", id: "Metrik", de: "Metriken", nl: "Metrieken", zh: "指标" },
  services: { en: "Services", ja: "サービス", id: "Layanan", de: "Dienste", nl: "Diensten", zh: "服务" },
  logs: { en: "Logs", ja: "ログ", id: "Log", de: "Protokolle", nl: "Logs", zh: "日志" },
  alerts: { en: "Alerts", ja: "アラート", id: "Peringatan", de: "Alarme", nl: "Alerts", zh: "告警" },
  settings: { en: "Settings", ja: "設定", id: "Pengaturan", de: "Einstellungen", nl: "Instellingen", zh: "设置" },
  dashboards: { en: "Dashboards", ja: "ダッシュボード", id: "Dasbor", de: "Dashboards", nl: "Dashboards", zh: "仪表板" },
  systemOverview: { en: "System Overview", ja: "システム概要", id: "Ringkasan Sistem", de: "Systemübersicht", nl: "Systeemoverzicht", zh: "系统总览" },
  searchPlaceholder: { en: "Search metrics...", ja: "メトリクスを検索...", id: "Cari metrik...", de: "Metriken suchen...", nl: "Zoek metrieken...", zh: "搜索指标..." },
  appearance: { en: "Appearance", ja: "外観", id: "Tampilan", de: "Erscheinungsbild", nl: "Uiterlijk", zh: "外观" },
  localization: { en: "Localization", ja: "ローカライズ", id: "Lokalisasi", de: "Lokalisierung", nl: "Localisatie", zh: "本地化" },
  saveChanges: { en: "Save Changes", ja: "変更を保存", id: "Simpan Perubahan", de: "Änderungen speichern", nl: "Wijzigingen opslaan", zh: "保存更改" },
  resetDefaults: { en: "Reset to Defaults", ja: "デフォルトに戻す", id: "Atur Ulang", de: "Zurücksetzen", nl: "Herstellen", zh: "重置默认" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("app-language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("app-language", language);
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
