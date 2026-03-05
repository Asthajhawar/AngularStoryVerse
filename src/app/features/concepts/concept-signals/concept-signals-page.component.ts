import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-signals-page',
  standalone: true,
  templateUrl: './concept-signals-page.component.html',
  styleUrl: './concept-signals-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptSignalsPageComponent {}

