import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputZipComponent } from './input-zip.component';

@Component({
  selector: 'app-root',
  imports: [InputZipComponent, FormsModule],
  templateUrl: './app.html',
})
export class App {
  protected readonly value = model(65432);
}
