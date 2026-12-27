/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#vendors": HTMLDivElement;
  readonly "#stalls": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
