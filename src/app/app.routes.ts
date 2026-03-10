import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
    title: 'Angular Storyverse',
  },
  {
    path: 'concept/idle-case-detection',
    loadComponent: () =>
      import('./features/concepts/concepts-idle-case-detection/concepts-idle-case-detection').then(
        (m) => m.IdleDemoComponent,
      ),
    title: 'Idle Case Detection · Angular Storyverse',
  },
  {
    path: 'concept/jwt-token-refresh',
    loadComponent: () =>
      import('./features/concepts/jwt-refresh-token/jwt-refresh-token').then(
        (m) => m.JwtRefreshToken,
      ),
    title: 'JWT Token Refresh Mechanism · Angular Storyverse',
  },
  {
    path: 'concept/components',
    loadComponent: () =>
      import('./features/concepts/concept-components/concept-components-page.component').then(
        (m) => m.ConceptComponentsPageComponent,
      ),
    title: 'Angular Components · Angular Storyverse',
  },
  {
    path: 'concept/directives',
    loadComponent: () =>
      import('./features/concepts/concept-directives/concept-directives-page.component').then(
        (m) => m.ConceptDirectivesPageComponent,
      ),
    title: 'Angular Directives · Angular Storyverse',
  },
  {
    path: 'concept/pipes',
    loadComponent: () =>
      import('./features/concepts/concept-pipes/concept-pipes-page.component').then(
        (m) => m.ConceptPipesPageComponent,
      ),
    title: 'Angular Pipes · Angular Storyverse',
  },
  {
    path: 'concept/dependency-injection',
    loadComponent: () =>
      import('./features/concepts/concept-dependency-injection/concept-dependency-injection-page.component').then(
        (m) => m.ConceptDependencyInjectionPageComponent,
      ),
    title: 'Dependency Injection · Angular Storyverse',
  },
  {
    path: 'concept/services',
    loadComponent: () =>
      import('./features/concepts/concept-services/concept-services-page.component').then(
        (m) => m.ConceptServicesPageComponent,
      ),
    title: 'Angular Services · Angular Storyverse',
  },
  {
    path: 'concept/rxjs',
    loadComponent: () =>
      import('./features/concepts/concept-rxjs/concept-rxjs-page.component').then(
        (m) => m.ConceptRxjsPageComponent,
      ),
    title: 'RxJS in Angular · Angular Storyverse',
  },
  {
    path: 'concept/signals',
    loadComponent: () =>
      import('./features/concepts/concept-signals/concept-signals-page.component').then(
        (m) => m.ConceptSignalsPageComponent,
      ),
    title: 'Signals in Angular · Angular Storyverse',
  },
  {
    path: 'concept/routing',
    loadComponent: () =>
      import('./features/concepts/concept-routing/concept-routing-page.component').then(
        (m) => m.ConceptRoutingPageComponent,
      ),
    title: 'Routing · Angular Storyverse',
  },
  {
    path: 'concept/forms',
    loadComponent: () =>
      import('./features/concepts/concept-forms/concept-forms-page.component').then(
        (m) => m.ConceptFormsPageComponent,
      ),
    title: 'Angular Forms · Angular Storyverse',
  },
  {
    path: 'concept/change-detection',
    loadComponent: () =>
      import('./features/concepts/concept-change-detection/concept-change-detection-page.component').then(
        (m) => m.ConceptChangeDetectionPageComponent,
      ),
    title: 'Change Detection · Angular Storyverse',
  },
  {
    path: 'concept/ngrx',
    loadComponent: () =>
      import('./features/concepts/concept-ngrx/concept-ngrx-page.component').then(
        (m) => m.ConceptNgrxPageComponent,
      ),
    title: 'NgRx State Management · Angular Storyverse',
  },
  {
    path: 'concept/performance',
    loadComponent: () =>
      import('./features/concepts/concept-performance/concept-performance-page.component').then(
        (m) => m.ConceptPerformancePageComponent,
      ),
    title: 'Performance Optimization · Angular Storyverse',
  },
  {
    path: 'concept/ssr-hydration',
    loadComponent: () =>
      import('./features/concepts/concept-ssr-hydration/concept-ssr-hydration-page.component').then(
        (m) => m.ConceptSsrHydrationPageComponent,
      ),
    title: 'SSR & Hydration · Angular Storyverse',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
