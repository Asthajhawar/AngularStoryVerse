import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-pipes-page',
  standalone: true,
  templateUrl: './concept-pipes-page.component.html',
  styleUrl: './concept-pipes-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptPipesPageComponent {}

