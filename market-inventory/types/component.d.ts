/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#category": HTMLSelectElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#goods": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
