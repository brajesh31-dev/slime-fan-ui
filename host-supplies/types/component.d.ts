/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#item": HTMLSelectElement;
  readonly "#amount": HTMLInputElement;
  readonly "#update": HTMLButtonElement;
  readonly "#supplies": HTMLDivElement;
  readonly "#missing": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
