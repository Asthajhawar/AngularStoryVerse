import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-concept-routing-page',
  standalone: true,
  templateUrl: './concept-routing-page.component.html',
  styleUrl: './concept-routing-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConceptRoutingPageComponent {}

