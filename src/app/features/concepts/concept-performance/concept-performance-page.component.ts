import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-performance-page',
  standalone: true,
  templateUrl: './concept-performance-page.component.html',
  styleUrl: './concept-performance-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptPerformancePageComponent {}

