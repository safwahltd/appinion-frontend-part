export function useTranslateField() {
  // const locale = useLocale();
  const { locale } = useI18n();

  return (field, field_bn) => {
    if (locale.value === "bn" && field_bn) return field_bn;
    else return field;
  };
}
