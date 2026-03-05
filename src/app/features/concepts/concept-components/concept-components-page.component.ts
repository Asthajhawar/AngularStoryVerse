import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-components-page',
  standalone: true,
  templateUrl: './concept-components-page.component.html',
  styleUrl: './concept-components-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptComponentsPageComponent {}

