import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-ssr-hydration-page',
  standalone: true,
  templateUrl: './concept-ssr-hydration-page.component.html',
  styleUrl: './concept-ssr-hydration-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptSsrHydrationPageComponent {}

