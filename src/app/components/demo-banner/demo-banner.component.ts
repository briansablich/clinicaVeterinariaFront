import { Component, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ApiStatusService } from '../../services/api-status.service';

@Component({
  selector: 'app-demo-banner',
  templateUrl: './demo-banner.component.html',
})
export class DemoBannerComponent {
  readonly status = inject(ApiStatusService).status;
  readonly demo = environment.demo;
}
