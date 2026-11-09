import type {CatalogProgram} from './catalog-programs';
// Snapshot, deliberately dated: the estimate is not a live payment quote.
export const fx={date:'04.11.2026',USD:453.26,TRY:9.07,source:'https://nationalbank.kz/en/exchangerates/ezhednevnye-oficialnye-rynochnye-kursy-valyut'};
export function kztEstimate(p:CatalogProgram){return p.fee&&p.currency?Math.round(p.fee*fx[p.currency]/100)*100:null}
export function annualKzt(p:CatalogProgram){const amount=kztEstimate(p);return amount&&p.period!=='программа'?amount*(p.period==='семестр'?2:1):null}
export function estimateText(p:CatalogProgram){const amount=kztEstimate(p);return amount?`≈ ${amount.toLocaleString('ru-RU')} ₸ / ${p.period}`:'По запросу'}
