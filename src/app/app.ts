import { Component, OnInit } from '@angular/core';
import { Pokemon, PokemonListEntry, PokemonService } from './services/pokemon.service';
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

  allPokemons: PokemonListEntry[] = [];
  filteredPokemons: PokemonListEntry[] = [];

  myTeam: Pokemon[] = [];

  searchTerm: string = '';

  ngOnInit() {
    this.loadTeam();
    this.loadExternalList();
  }

  loadExternalList() {
    this.pokeService.getAllPokemons(151).subscribe((data: any) => {
      this.allPokemons = data.results.map((p: any) => {
        const parts = p.url.split('/');
        const id = parts[parts.length - 2];

        return {
          name: p.name,
          url: p.url,
          id: id,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        };
      });

      this.filteredPokemons = this.allPokemons;
    });
  }

  onSearch(term: string) {
    this.searchTerm = term;
    if (term) {
      this.filteredPokemons = this.allPokemons.filter((p) =>
        p.name.toLowerCase().includes(term.toLowerCase())
      );
    } else {
      this.filteredPokemons = this.allPokemons;
    }
  }

  addToTeam(entry: PokemonListEntry) {
    this.pokeService.getPokemonDetails(entry.name).subscribe((details) => {
      const newPokemon: Pokemon = {
        name: details.name,
        sprite_url: details.sprites.front_default,
      };

      this.pokeService.addPokemon(newPokemon).subscribe({
        next: () => {
          this.loadTeam();
        },
        error: (err) => alert(err.error.detail || 'Erro ao adicionar'),
      });
    });
  }

  loadTeam() {
    this.pokeService.getTeam().subscribe((data) => (this.myTeam = data));
  }

  onDelete(id: string) {
    this.pokeService.removePokemon(id).subscribe(() => this.loadTeam());
  }

  onUpdateNickname(pokemon: Pokemon) {
    if (!pokemon.id) return;

    const nickname = prompt('Digite o apelido');
    if (!nickname) return;
    
    this.pokeService.updateNickname(pokemon.id, nickname).subscribe(() => {
      this.loadTeam();
    });
  }
}
