import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-forms-page',
  standalone: true,
  templateUrl: './concept-forms-page.component.html',
  styleUrl: './concept-forms-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptFormsPageComponent {}

