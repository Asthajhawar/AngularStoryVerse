import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-directives-page',
  standalone: true,
  templateUrl: './concept-directives-page.component.html',
  styleUrl: './concept-directives-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptDirectivesPageComponent {}

