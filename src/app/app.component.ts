import { Component } from '@angular/core';
import { MuralComponent } from './components/mural/mural.component';
import { FraseDoDiaComponent } from './components/frase-do-dia/frase-do-dia.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MuralComponent, FraseDoDiaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
