import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-change-detection-page',
  standalone: true,
  templateUrl: './concept-change-detection-page.component.html',
  styleUrl: './concept-change-detection-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptChangeDetectionPageComponent {}

