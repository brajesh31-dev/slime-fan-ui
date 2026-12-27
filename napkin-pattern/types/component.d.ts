/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#rows": HTMLInputElement;
  readonly "#cols": HTMLInputElement;
  readonly "#motif": HTMLSelectElement;
  readonly "#pattern": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
