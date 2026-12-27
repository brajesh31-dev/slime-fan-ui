/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#guest": HTMLSelectElement;
  readonly "#seats": HTMLDivElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
