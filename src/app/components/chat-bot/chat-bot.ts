import {
  afterRenderEffect,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { GeminiService } from '../../services/gemini.service';
import { ChatMessage } from '../../interfaces/chat-message.interface';
import { CdkScrollable } from '@angular/cdk/scrolling';

@Component({
  imports: [CdkScrollable],
  selector: 'app-chat-bot',
  styleUrl: './chat-bot.scss',
  templateUrl: './chat-bot.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBot implements AfterViewInit {
  private gemini = inject(GeminiService);

  readonly messages = signal<ChatMessage[]>([]);
  readonly draft = signal('');
  readonly streaming = signal('');
  readonly isStreaming = signal(false);
  readonly stopRequested = signal(false);
  scrollOffset = signal(0);
  scrollable = viewChild.required(CdkScrollable);

  readonly canSend = computed(() => this.draft().trim().length > 0 && !this.isStreaming());

  private scroller = viewChild<ElementRef<HTMLDivElement>>('scroller');

  ngAfterViewInit(): void {
    const scrollable = this.scrollable();
    scrollable.elementScrolled().subscribe(() => {
      this.scrollOffset.set(Math.round(scrollable.measureScrollOffset('top')));
    });
  }

  constructor() {
    afterRenderEffect(() => {
      // Read the streaming buffer and message count to re-trigger on ervery update,
      // then scroll to the bottom on the next animation frame
      this.streaming();
      this.messages().length;
      const el = this.scroller()?.nativeElement;
      if (el) requestAnimationFrame(() => (el.scrollTop = el.scrollHeight));
    });
  }

  async send() {
    if (!this.canSend()) return;

    const userMessage: ChatMessage = { role: 'user', content: this.draft().trim() };
    this.messages.update((m: ChatMessage[]) => [...m, userMessage]);
    this.draft.set('');
    this.streaming.set('');
    this.isStreaming.set(true);
    this.stopRequested.set(false);

    try {
      for await (const delta of this.gemini.stream(this.messages(), () => this.stopRequested())) {
        this.streaming.update((s: string) => s + delta);
      }
    } catch (error) {
      this.streaming.update((s: string) => s + `\n\n_Error: ${(error as Error).message}_`);
    } finally {
      const final = this.streaming();

      if (final) {
        this.messages.update((m: ChatMessage[]) => [...m, { role: 'model', content: final }]);
      }
      this.streaming.set('');
      this.isStreaming.set(false);
    }
  }

  stop() {
    this.stopRequested.set(true);
  }
}
