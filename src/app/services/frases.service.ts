import { Injectable } from '@angular/core';

export interface FraseDia {
  dia: number;
  texto: string;
  autor?: string;
}

@Injectable({ providedIn: 'root' })
export class FrasesService {

  // ─────────────────────────────────────────────
  //  EDITE AQUI: adicione quantas frases quiser.
  //  O índice do array (0, 1, 2...) define o dia.
  //  Dia 1 = index 0, Dia 2 = index 1, etc.
  // ─────────────────────────────────────────────
  private readonly frases: FraseDia[] = [
    { dia: 1,  texto: 'Você é a melhor coisa que já aconteceu na minha vida.' },
    { dia: 2,  texto: 'Cada dia ao seu lado é um presente que não merece ser esquecido.' },
    { dia: 3,  texto: 'Você transforma os dias comuns em momentos que quero guardar para sempre.' },
    { dia: 4,  texto: 'A sua risada é o som favorito que já ouvi.' },
    { dia: 5,  texto: 'Obrigado por ser exatamente quem você é — sem nenhuma mudança.' },
    { dia: 6,  texto: 'Estar com você é onde eu sempre quis estar.' },
    { dia: 7,  texto: 'Você faz tudo melhor só de estar presente.' },
    { dia: 8,  texto: 'Eu não sabia que algo podia ser tão bom até te conhecer.' },
    { dia: 9,  texto: 'Você é o meu lugar favorito no mundo inteiro.' },
    { dia: 10, texto: 'Cada foto nossa conta uma história que quero continuar escrevendo.' },
    // ↑ Adicione mais frases seguindo o mesmo padrão ↑
  ];

  getFraseDoDia(): FraseDia {
    const hoje = new Date();
    // Usa dia do ano (1–365) para selecionar a frase ciclicamente
    const inicio = new Date(hoje.getFullYear(), 0, 0);
    const diff = hoje.getTime() - inicio.getTime();
    const diaDoAno = Math.floor(diff / (1000 * 60 * 60 * 24));
    const idx = (diaDoAno - 1) % this.frases.length;
    return this.frases[idx >= 0 ? idx : 0];
  }

  getTotalFrases(): number {
    return this.frases.length;
  }
}
