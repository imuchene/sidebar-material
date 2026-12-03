import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule} from '@angular/material/toolbar'
import { MatSidenavModule} from '@angular/material/sidenav'
import { MatIconModule} from '@angular/material/icon'
import { MatDividerModule} from '@angular/material/divider'
import { MatListModule} from '@angular/material/list'

@Component({
  imports: [RouterOutlet, MatToolbarModule, MatSidenavModule, MatIconModule, MatDividerModule, MatListModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('sidebar-material');
}
