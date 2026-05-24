import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-music',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './music.html',
  styleUrls: ['./music.css']
})
export class MusicComponent {

  pesquisa = '';
  musicas: any[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  buscarMusicas() {

    const termo = this.pesquisa.trim();

    if (!termo) {
      alert('Digite algo!');
      return;
    }

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(termo)}&entity=song&limit=10`
    )
    .then(resposta => resposta.json())
    .then(dados => {

      this.musicas = dados.results;

      // 👇 força atualização da tela
      this.cdr.detectChanges();

    })
    .catch(() => {

      alert('Erro ao buscar músicas.');

    });

  }
}