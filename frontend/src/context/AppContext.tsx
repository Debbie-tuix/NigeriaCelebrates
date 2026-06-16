import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "EN" | "PD" | "YO" | "HA" | "IG";

export const LANGUAGES: { code: Lang; label: string; flag: string }[] = [
  { code: "EN", label: "English", flag: "🇬🇧" },
  { code: "PD", label: "Pidgin", flag: "🇳🇬" },
  { code: "YO", label: "Yoruba", flag: "🟢" },
  { code: "HA", label: "Hausa", flag: "🟢" },
  { code: "IG", label: "Igbo", flag: "🟢" },
];

const GREETINGS: Record<Lang, string> = {
  EN: "Welcome to the celebration",
  PD: "You welcome, make we gist!",
  YO: "Káàbọ̀ sí ayẹyẹ náà",
  HA: "Barka da zuwa bikin",
  IG: "Nnọọ na mmemme ahụ",
};

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  greeting: string;
  user: { name: string; state: string } | null;
  login: (name: string, state: string) => void;
  logout: () => void;
  notifications: number;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("EN");
  const [user, setUser] = useState<{ name: string; state: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("nc-lang") as Lang | null;
    if (saved) setLang(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("nc-lang", lang);
  }, [lang]);

  return (
    <Ctx.Provider
      value={{
        lang,
        setLang,
        greeting: GREETINGS[lang],
        user,
        login: (name, state) => setUser({ name, state }),
        logout: () => setUser(null),
        notifications: 4,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
