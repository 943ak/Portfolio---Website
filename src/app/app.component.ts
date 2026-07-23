import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Project = {
  index: string;
  title: string;
  description: string;
  result: string;
  technologies: string[];
  motif: 'network' | 'terminal' | 'scheduler' | 'rag';
};

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly currentYear = new Date().getFullYear();
  readonly isLight = signal(false);
  readonly menuOpen = signal(false);
  readonly formState = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  readonly scrollProgress = signal(0);

  readonly projects: Project[] = [
    {
      index: '01',
      title: 'Multiplayer LAN Pong',
      description:
        'A networked Pong game built around a TCP client-server architecture, designed for low-latency play across connected systems.',
      result:
        'Real-time paddle synchronization, deterministic collision handling, and replicated scoring.',
      technologies: ['C++', 'SFML', 'TCP/IP'],
      motif: 'network',
    },
    {
      index: '02',
      title: 'UNIX Shell',
      description:
        'A custom command-line shell that exposes the mechanics behind process execution, pipes, and I/O redirection.',
      result:
        'Process creation, command execution, and file-descriptor management using POSIX system calls.',
      technologies: ['C', 'POSIX', 'Linux'],
      motif: 'terminal',
    },
    {
      index: '03',
      title: 'CPU Scheduling Simulator',
      description:
        'An interactive simulator for exploring FCFS and Round Robin scheduling behavior and trade-offs.',
      result:
        'Waiting and turnaround-time analysis with a clear, generated Gantt timeline.',
      technologies: ['C', 'C++', 'Algorithms'],
      motif: 'scheduler',
    },
    {
      index: '04',
      title: 'LLM-Powered RAG Chatbot',
      description:
        'A full-stack conversational system that grounds local language models in retrieved, context-relevant knowledge.',
      result:
        'Context-aware responses through Ollama, vector search, and a responsive Angular interface.',
      technologies: ['Angular', 'Python', 'Ollama', 'ChromaDB'],
      motif: 'rag',
    },
  ];

  readonly skills = [
    { group: 'Core', items: ['C', 'C++', 'Java', 'Python'] },
    { group: 'Systems', items: ['POSIX', 'Networking', 'Data-oriented design', 'Git'] },
    { group: 'AI', items: ['Azure AI', 'Ollama', 'Hugging Face', 'OpenCV', 'Scikit-learn'] },
    { group: 'Application', items: ['Angular', 'REST APIs', 'MySQL', 'ChromaDB'] },
  ];

  private observer?: IntersectionObserver;

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {
    const storedTheme = localStorage.getItem('portfolio-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    this.isLight.set(storedTheme ? storedTheme === 'light' : prefersLight);
    this.applyTheme();
  }

  ngAfterViewInit(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = this.elementRef.nativeElement.querySelectorAll<HTMLElement>('[data-reveal]');

    if (reduceMotion) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );

    revealElements.forEach((element) => this.observer?.observe(element));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(scrollable > 0 ? window.scrollY / scrollable : 0);
  }

  @HostListener('window:pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
  }

  toggleTheme(): void {
    this.isLight.update((value) => !value);
    localStorage.setItem('portfolio-theme', this.isLight() ? 'light' : 'dark');
    this.applyTheme();
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  async submitContact(form: HTMLFormElement): Promise<void> {
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    this.formState.set('sending');
    const formData = new FormData(form);
    formData.set('form-name', 'contact');
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, value.toString()));

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) throw new Error('Form submission unavailable');
      this.formState.set('sent');
      form.reset();
    } catch {
      this.formState.set('error');
    }
  }

  private applyTheme(): void {
    document.documentElement.dataset['theme'] = this.isLight() ? 'light' : 'dark';
  }
}
