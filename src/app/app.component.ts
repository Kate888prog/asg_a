import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        RouterLink,
        RouterLinkActive,
        RouterOutlet,
    ],
})
export class AppComponent implements OnInit {
  title = 'Angular-Slickgrid';

  constructor(private router: Router) {}

  ngOnInit() {
    // Автоматический переход при загрузке компонента
    this.router.navigate(['/example33']);
  }
}