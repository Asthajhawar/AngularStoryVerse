import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-ngrx-page',
  standalone: true,
  templateUrl: './concept-ngrx-page.component.html',
  styleUrl: './concept-ngrx-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptNgrxPageComponent {}

