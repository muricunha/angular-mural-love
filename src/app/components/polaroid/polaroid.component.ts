import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FotoItem {
  src: string;
  legenda: string;
  rotacao?: number;    // graus (-6 a 6)
  destaque?: boolean;  // polaroid maior
}

@Component({
  selector: 'app-polaroid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './polaroid.component.html',
  styleUrl: './polaroid.component.scss'
})
export class PolaroidComponent {
  @Input() foto!: FotoItem;
  hover = false;
}
