import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrasesService, FraseDia } from '../../services/frases.service';

@Component({
  selector: 'app-frase-do-dia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './frase-do-dia.component.html',
  styleUrl: './frase-do-dia.component.scss'
})
export class FraseDoDiaComponent implements OnInit {
  frase: FraseDia | null = null;
  revelada = false;
  animando = false;

  hoje = new Date();

  constructor(private frasesService: FrasesService) {}

  ngOnInit() {
    this.frase = this.frasesService.getFraseDoDia();
  }

  revelar() {
    if (this.revelada || this.animando) return;
    this.animando = true;
    setTimeout(() => {
      this.revelada = true;
      this.animando = false;
    }, 100);
  }

  get dataFormatada(): string {
    return this.hoje.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
