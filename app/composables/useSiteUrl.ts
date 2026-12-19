/**
 * Absolute origin of the site, used for og:url and og:image.
 * Prefers the i18n baseUrl (NUXT_PUBLIC_I18N_BASE_URL) so prerendered pages
 * get the production domain, and falls back to the current request origin.
 */
export function useSiteUrl() {
  const baseUrl = useRuntimeConfig().public.i18n?.baseUrl
  return (baseUrl || useRequestURL().origin).replace(/\/$/, '')
}
