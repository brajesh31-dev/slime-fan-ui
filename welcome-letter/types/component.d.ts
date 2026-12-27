/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#guest": HTMLInputElement;
  readonly "#body": HTMLTextAreaElement;
  readonly "#host": HTMLInputElement;
  readonly "#save": HTMLButtonElement;
  readonly "#to": HTMLHeadingElement;
  readonly "#copy": HTMLParagraphElement;
  readonly "#from": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
