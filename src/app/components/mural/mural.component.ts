import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolaroidComponent, FotoItem } from '../polaroid/polaroid.component';

@Component({
  selector: 'app-mural',
  standalone: true,
  imports: [CommonModule, PolaroidComponent],
  templateUrl: './mural.component.html',
  styleUrl: './mural.component.scss'
})
export class MuralComponent {

  // ─────────────────────────────────────────────────────────
  //  EDITE AQUI: adicione suas fotos.
  //
  //  src:      caminho da imagem (ex: 'assets/fotos/foto1.jpg')
  //            deixe '' para mostrar placeholder
  //  legenda:  texto embaixo do polaroid
  //  rotacao:  inclinação em graus, de -6 a 6 (opcional)
  //  destaque: true = polaroid maior (opcional)
  // ─────────────────────────────────────────────────────────
  fotos: FotoItem[] = [
    { src: '', legenda: 'Nossa primeira foto',     rotacao: -3  },
    { src: '', legenda: 'Aquela viagem incrível',  rotacao:  2, destaque: true },
    { src: '', legenda: 'Dia especial juntos',     rotacao: -1  },
    { src: '', legenda: 'O nosso lugar favorito',  rotacao:  4  },
    { src: '', legenda: 'Tarde de domingo',        rotacao: -2, destaque: true },
    { src: '', legenda: 'Risada sem motivo',       rotacao:  3  },
    { src: '', legenda: 'Memória que guardo',      rotacao: -4  },
    { src: '', legenda: 'Quando tudo começou',     rotacao:  1  },
    { src: '', legenda: 'Um momento qualquer',     rotacao: -2  },
    { src: '', legenda: 'Felicidade simples',      rotacao:  5  },
    { src: '', legenda: 'Só nós dois',             rotacao: -3, destaque: true },
    { src: '', legenda: 'Mais uma memória',        rotacao:  2  },
  ];
}
