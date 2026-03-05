import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-rxjs-page',
  standalone: true,
  templateUrl: './concept-rxjs-page.component.html',
  styleUrl: './concept-rxjs-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptRxjsPageComponent {}

