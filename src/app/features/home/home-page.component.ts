import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

type Topic = {
  id: string;
  title: string;
  description: string;
  route: string;
  accent: string;
};

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, NgClass],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  readonly topics: Topic[] = [
    {
      id: 'idle',
      title: 'Idle Case Detection',
      description: 'Build UI chapters with reusable building blocks.',
      route: '/concept/idle-case-detection',
      accent: 'from-cyan-400 via-blue-500 to-purple-500',
    },
    {
      id: 'jwt-refresh',
      title: 'JWT Token Refresh Mechanism',
      description:
        'Automatically refresh expired JWT tokens using interceptors.',
      route: '/concept/jwt-token-refresh',
      accent: 'from-orange-400 via-pink-500 to-rose-500',
    },
    {
      id: 'components',
      title: 'Components',
      description: 'Build UI chapters with reusable building blocks.',
      route: '/concept/components',
      accent: 'from-cyan-400 via-blue-500 to-purple-500',
    },
    {
      id: 'directives',
      title: 'Directives',
      description: 'Teach the DOM new behaviors and structures.',
      route: '/concept/directives',
      accent: 'from-purple-500 via-pink-500 to-rose-500',
    },
    {
      id: 'pipes',
      title: 'Pipes',
      description: 'Transform and format data in templates.',
      route: '/concept/pipes',
      accent: 'from-sky-400 via-cyan-400 to-emerald-400',
    },
    {
      id: 'di',
      title: 'Dependency Injection',
      description: 'Wire collaborators with providers and injectors.',
      route: '/concept/dependency-injection',
      accent: 'from-blue-500 via-indigo-500 to-sky-500',
    },
    {
      id: 'services',
      title: 'Services',
      description: 'Share logic and orchestrate data flows.',
      route: '/concept/services',
      accent: 'from-emerald-400 via-teal-400 to-cyan-400',
    },
    {
      id: 'rxjs',
      title: 'RxJS',
      description: 'Model async streams and time with operators.',
      route: '/concept/rxjs',
      accent: 'from-fuchsia-500 via-purple-500 to-sky-500',
    },
    {
      id: 'signals',
      title: 'Signals',
      description: 'Fine-grained reactivity with modern Angular signals.',
      route: '/concept/signals',
      accent: 'from-cyan-300 via-emerald-400 to-lime-400',
    },
    {
      id: 'routing',
      title: 'Routing',
      description: 'Navigate between worlds with lazy loading.',
      route: '/concept/routing',
      accent: 'from-indigo-500 via-blue-500 to-cyan-400',
    },
    {
      id: 'forms',
      title: 'Forms',
      description: 'Capture intent with validation and controls.',
      route: '/concept/forms',
      accent: 'from-teal-400 via-cyan-400 to-sky-500',
    },
    {
      id: 'cd',
      title: 'Change Detection',
      description: 'Control rendering cadence and performance.',
      route: '/concept/change-detection',
      accent: 'from-sky-400 via-blue-500 to-purple-500',
    },
    {
      id: 'ngrx',
      title: 'NgRx State',
      description: 'Predictable state flows with actions and reducers.',
      route: '/concept/ngrx',
      accent: 'from-violet-500 via-fuchsia-500 to-rose-500',
    },
    {
      id: 'perf',
      title: 'Performance Optimization',
      description: 'Hit fast loads and smooth interactions.',
      route: '/concept/performance',
      accent: 'from-emerald-400 via-cyan-400 to-blue-500',
    },
    {
      id: 'ssr',
      title: 'SSR & Hydration',
      description: 'Render on the server, resume on the client.',
      route: '/concept/ssr-hydration',
      accent: 'from-pink-500 via-purple-500 to-indigo-500',
    },
  ];

  trackById = (_: number, t: Topic) => t.id;
}
