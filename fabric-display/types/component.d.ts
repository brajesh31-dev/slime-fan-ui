/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#width": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#direction": HTMLSelectElement;
  readonly "#fabric": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
