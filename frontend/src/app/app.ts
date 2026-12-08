import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageLoginComponents } from './features/goblal/login/page.login.components';
import { FloatingInformationMessageComponent } from "./shared/components/floating.information.message.component/floating.information.message.component";
import { HomePageComponent } from './features/authenticated/homePage/home.page.component';
import { DeleteAccountDialogComponent } from './shared/components/menu.component/components/delete.account.dialog.component/delete.account.dialog.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PageLoginComponents, FloatingInformationMessageComponent, HomePageComponent, DeleteAccountDialogComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demoflix-version-2.0');
}
