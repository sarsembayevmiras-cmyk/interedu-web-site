// Hangi içeriğin hangi derlemede görüneceği. Saf fonksiyon: birim testi tests/visibility.test.ts
// - Yayın derlemesi (npm run build → dist/): yalnız "published".
// - Yerel geliştirme (npm run dev) ve taslak önizleme (npm run build:drafts → dist-drafts/): hepsi.
export type Status = "draft" | "published";

export function visibleEntries<T extends { data: { status: Status } }>(list: T[], showDrafts: boolean): T[] {
  return showDrafts ? list : list.filter((e) => e.data.status === "published");
}

/** Taslakların gösterilip gösterilmeyeceği: yalnız dev sunucusunda veya INTEREDU_SHOW_DRAFTS=1 ile. */
export const shouldShowDrafts = (isDev: boolean, env: Record<string, string | undefined>) =>
  isDev || env.INTEREDU_SHOW_DRAFTS === "1";
