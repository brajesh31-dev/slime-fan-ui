/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#item": HTMLInputElement;
  readonly "#points": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#ledger": HTMLDivElement;
  readonly "#balance": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
