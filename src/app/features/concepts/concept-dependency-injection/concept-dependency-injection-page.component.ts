import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-dependency-injection-page',
  standalone: true,
  templateUrl: './concept-dependency-injection-page.component.html',
  styleUrl: './concept-dependency-injection-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptDependencyInjectionPageComponent {}

