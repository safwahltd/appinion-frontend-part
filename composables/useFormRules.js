export function useFormRules() {
  const { locale } = useI18n();
  const formRules = ref(null);

  // Watch for locale changes and update form rules
  watchEffect(() => {
    formRules.value = createFormRules(locale.value);
  });

  return { formRules };
}
