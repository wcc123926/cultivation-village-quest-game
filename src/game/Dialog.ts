import { DialogLine } from '../types';

export class Dialog {
  private container: HTMLElement;
  private speakerElement: HTMLElement;
  private textElement: HTMLElement;
  private continueElement: HTMLElement;
  private currentDialogs: DialogLine[] = [];
  private currentIndex: number = 0;
  private onComplete: (() => void) | null = null;
  private isTyping: boolean = false;
  private typingTimer: number | null = null;

  constructor() {
    this.container = document.getElementById('dialog-box')!;
    this.speakerElement = document.getElementById('dialog-speaker')!;
    this.textElement = document.getElementById('dialog-text')!;
    this.continueElement = document.getElementById('dialog-continue')!;
    
    this.bindEvents();
  }

  private bindEvents(): void {
    this.container.addEventListener('click', () => {
      if (this.isTyping) {
        this.skipTyping();
      } else {
        this.next();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (this.isVisible()) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          if (this.isTyping) {
            this.skipTyping();
          } else {
            this.next();
          }
        }
      }
    });
  }

  show(dialogs: DialogLine[], onComplete?: () => void): void {
    this.currentDialogs = dialogs;
    this.currentIndex = 0;
    this.onComplete = onComplete || null;
    this.container.classList.remove('hidden');
    this.displayCurrentLine();
  }

  private displayCurrentLine(): void {
    const line = this.currentDialogs[this.currentIndex];
    if (!line) {
      this.hide();
      return;
    }

    this.speakerElement.textContent = line.speaker;
    this.textElement.textContent = '';
    this.continueElement.style.visibility = 'hidden';
    this.isTyping = true;
    
    let charIndex = 0;
    const text = line.text;
    
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
    }
    
    this.typingTimer = window.setInterval(() => {
      if (charIndex < text.length) {
        this.textElement.textContent += text[charIndex];
        charIndex++;
      } else {
        if (this.typingTimer) {
          clearInterval(this.typingTimer);
          this.typingTimer = null;
        }
        this.isTyping = false;
        this.continueElement.style.visibility = 'visible';
      }
    }, 30);
  }

  private skipTyping(): void {
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
      this.typingTimer = null;
    }
    
    const line = this.currentDialogs[this.currentIndex];
    if (line) {
      this.textElement.textContent = line.text;
    }
    
    this.isTyping = false;
    this.continueElement.style.visibility = 'visible';
  }

  next(): void {
    this.currentIndex++;
    if (this.currentIndex >= this.currentDialogs.length) {
      this.hide();
      if (this.onComplete) {
        this.onComplete();
        this.onComplete = null;
      }
    } else {
      this.displayCurrentLine();
    }
  }

  hide(): void {
    this.container.classList.add('hidden');
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
      this.typingTimer = null;
    }
    this.isTyping = false;
  }

  isVisible(): boolean {
    return !this.container.classList.contains('hidden');
  }
}
