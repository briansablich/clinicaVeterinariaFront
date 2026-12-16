import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly env = environment;
  readonly swagger = environment.apiUrl.replace(/\/api$/, '') + '/swagger-ui.html';
}
