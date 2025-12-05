import { Component, OnInit } from '@angular/core';
import { Pokemon, PokemonService } from './services/pokemon.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  constructor(private readonly pokeService: PokemonService) {}

  searchTerm: string = '';
  searchResult: any = null;
  errorMsg: string = '';

  myTeam: Pokemon[] = [];

  ngOnInit() {
    this.loadTeam();
  }

  loadTeam() {
    this.pokeService.getTeam().subscribe((data) => {
      this.myTeam = data;
    });
  }

  onSearch() {
    if (!this.searchTerm) return;
    this.errorMsg = '';
    this.searchResult = null;

    this.pokeService.searchPokemon(this.searchTerm).subscribe({
      next: (res) => {
        this.searchResult = {
          name: res.name,
          sprite_url: res.sprites.front_default,
          types: res.types.map((t: any) => t.type.name),
        };
      },
      error: () => {
        this.errorMsg = 'Pokémon não encontrado!';
      },
    });
  }

  addToTeam() {
    if (!this.searchResult) return;

    this.pokeService.addPokemon(this.searchResult).subscribe({
      next: () => {
        this.loadTeam();
        this.searchResult = null;
        this.searchTerm = '';
      },
      error: (err) => alert(err.error.detail || 'Erro ao adicionar'),
    });
  }

  onDelete(id: string) {
    this.pokeService.removePokemon(id).subscribe(() => {
      this.loadTeam();
    });
  }

  onUpdateNickname(pokemon: Pokemon, newNick: string) {
    if (!pokemon.id) return;
    this.pokeService.updateNickname(pokemon.id, newNick).subscribe(() => {
      this.loadTeam();
    });
  }
}
