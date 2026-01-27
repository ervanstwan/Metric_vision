import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun, Monitor, Languages } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";

export default function Settings() {
  const { language, setLanguage, t } = useLanguage();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  }, [theme]);

  const languages = [
    { value: "en", label: "English" },
    { value: "ja", label: "日本語 (Japanese)" },
    { value: "id", label: "Bahasa Indonesia" },
    { value: "de", label: "Deutsch (German)" },
    { value: "nl", label: "Nederlands (Dutch)" },
    { value: "zh", label: "中文 (Chinese)" },
  ];

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">{t("settings")}</h1>
          <p className="text-muted-foreground">Configure your dashboard preferences and localization.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MetricsPanel title={t("appearance")} description="Customize how the dashboard looks.">
            <div className="space-y-6 py-4">
              <RadioGroup value={theme} onValueChange={(v) => setTheme(v as any)} className="grid grid-cols-3 gap-4">
                <div>
                  <Label
                    className={`flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer ${theme === 'light' ? 'border-primary' : ''}`}
                    onClick={() => setTheme("light")}
                  >
                    <Sun className="mb-3 h-6 w-6" />
                    <span className="text-xs font-medium">Light</span>
                  </Label>
                </div>
                <div>
                  <Label
                    className={`flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer ${theme === 'dark' ? 'border-primary' : ''}`}
                    onClick={() => setTheme("dark")}
                  >
                    <Moon className="mb-3 h-6 w-6" />
                    <span className="text-xs font-medium">Dark</span>
                  </Label>
                </div>
                <div>
                  <Label
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 opacity-50 cursor-not-allowed"
                  >
                    <Monitor className="mb-3 h-6 w-6" />
                    <span className="text-xs font-medium">System</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </MetricsPanel>

          <MetricsPanel title={t("localization")} description="Select your preferred language for the interface.">
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <Languages className="h-5 w-5 text-muted-foreground" />
                <Select value={language} onValueChange={(v) => setLanguage(v as any)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <p className="text-[10px] text-muted-foreground italic">
                * Language selection in this prototype will update UI labels across the dashboard.
              </p>
            </div>
          </MetricsPanel>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline">{t("resetDefaults")}</Button>
          <Button>{t("saveChanges")}</Button>
        </div>
      </div>
    </DashboardShell>
  );
}
