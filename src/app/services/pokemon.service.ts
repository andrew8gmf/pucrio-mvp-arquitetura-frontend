import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PokemonListEntry {
  name: string;
  url: string;
  id?: string;
  image?: string;
}

export interface Pokemon {
  id?: string;
  name: string;
  sprite_url: string;
  nickname?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  constructor(private readonly http: HttpClient) {}

  private readonly externalApiUrl = 'https://pokeapi.co/api/v2/pokemon';
  private readonly myBackendUrl = 'http://localhost:8000/team';

  getAllPokemons(limit: number = 151): Observable<any> {
    return this.http.get(`${this.externalApiUrl}?limit=${limit}`);
  }

  getPokemonDetails(name: string): Observable<any> {
    return this.http.get(`${this.externalApiUrl}/${name}`);
  }

  getTeam(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(this.myBackendUrl);
  }

  addPokemon(pokemon: Pokemon): Observable<Pokemon> {
    return this.http.post<Pokemon>(this.myBackendUrl, pokemon);
  }

  removePokemon(id: string): Observable<void> {
    return this.http.delete<void>(`${this.myBackendUrl}/${id}`);
  }

  updateNickname(id: string, nickname: string): Observable<Pokemon> {
    return this.http.put<Pokemon>(`${this.myBackendUrl}/${id}`, { nickname });
  }
}
