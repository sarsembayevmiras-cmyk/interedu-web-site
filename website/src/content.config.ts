// Astro Content Collections tanımı. Şemalar: src/content/schemas.ts
// Veriler: src/content/{countries,universities,programs,sections}/*.json ve src/content/articles/{kk,ru}/*.md
// Kayıt kimliği (id) her zaman dosya yolundan gelir (ör. "turkey", "kk/qujattar-tizimi"); `slug` alanı yalnız
// sayfa adresi içindir. Böylece adres değişse bile ilişkiler (ör. "country": "turkey") bozulmaz.
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { makeSchemas } from "./content/schemas";

const s = makeSchemas(reference);
const base = "./src/content";
const fromPath = ({ entry }: { entry: string }) => entry.replace(/\.(json|md)$/, "");
const files = (dir: string, pattern: string) => glob({ pattern, base: `${base}/${dir}`, generateId: fromPath });

export const collections = {
  countries: defineCollection({ loader: files("countries", "*.json"), schema: s.country }),
  universities: defineCollection({ loader: files("universities", "*.json"), schema: s.university }),
  programs: defineCollection({ loader: files("programs", "*.json"), schema: s.program }),
  articles: defineCollection({ loader: files("articles", "{kk,ru}/*.md"), schema: s.article }),
  sections: defineCollection({ loader: files("sections", "*.json"), schema: s.section }),
};
