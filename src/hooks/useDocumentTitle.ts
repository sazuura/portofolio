import { useEffect } from "react";
import { useLanguage } from "./useLanguage";

export function useDocumentTitle(titleKey: string) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.title = t(titleKey);
  }, [t, lang, titleKey]);
}
