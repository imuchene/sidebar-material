import { AfterViewInit, Component, inject, signal, ViewChild } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';

@Component({
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
    MatButtonModule,
    RouterLinkWithHref,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly title = signal('sidebar-material');
  @ViewChild(MatSidenav)
  public sideNav!: MatSidenav;

  private observer = inject(BreakpointObserver);
  private router = inject(Router);

  ngAfterViewInit(): void {
    this.observer.observe(['(max-width: 800px)']).subscribe((res: BreakpointState) => {
      if (res.matches) {
        this.sideNav.mode = 'over';
        this.sideNav.close();
      } else {
        this.sideNav.mode = 'side';
        this.sideNav.open();
      }
    });
  }
}
