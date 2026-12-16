import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { DemoBannerComponent } from './components/demo-banner/demo-banner.component';
import { FooterComponent } from './components/footer/footer.component';
import { ApiStatusService } from './services/api-status.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, DemoBannerComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly apiStatus = inject(ApiStatusService);

  ngOnInit(): void {
    this.apiStatus.wake();
  }
}
