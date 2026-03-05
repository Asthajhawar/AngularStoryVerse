import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-services-page',
  standalone: true,
  templateUrl: './concept-services-page.component.html',
  styleUrl: './concept-services-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptServicesPageComponent {}

