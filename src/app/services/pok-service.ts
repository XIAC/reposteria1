import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable, switchMap } from 'rxjs';
import { Pokemon, PokemonListItem, PokemonListResponse } from '../modelos/item.model';

@Injectable({
  providedIn: 'root',
})
export class PokService {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}
   /** 
   * Obtiene una lista de Pokémon con sus detalles completos
   * 
   * @param limit - cantidad de pokémon a obtener
   * @param offset - desde qué posición comenzar
   * @returns Observable que emite un array de Pokémon con detalles completos
   */
  getPokemons(limit: number = 20, offset: number = 0): Observable<Pokemon[]> {
     // 1️⃣ Se hace una petición HTTP para obtener la lista básica (nombre + URL)
    return this.http.get<PokemonListResponse>(`${this.apiUrl}?limit=${limit}&offset=${offset}`)
      //     El pipe hace lo mismo, pero con datos en lugar de agua.
      // Sirve para transformar o modificar los datos que vienen de un Observable.
      .pipe(
        // 2️⃣ switchMap transforma la respuesta anterior (lista básica)
        //     en un nuevo Observable que traerá los detalles de cada Pokémon
        switchMap(response => {
          // 3️⃣ Por cada Pokémon en la lista, se prepara una nueva petición HTTP
          const requests = response.results.map((p: PokemonListItem) =>
            this.getPokemonDetail(p.name)
          );
            // 4️⃣ forkJoin combina todas las peticiones (Observables)
          //     y emite un único valor cuando TODAS han terminado.
          //     Resultado: un array de Pokémon con todos sus detalles
          return forkJoin(requests);
        })
      );
  }
/**
   * Obtiene los detalles de un solo Pokémon
   * 
   * @param name - nombre del Pokémon (por ejemplo, "pikachu")
   * @returns Observable que emite los datos del Pokémon
   */
  getPokemonDetail(name: string): Observable<Pokemon> {
      // Cada llamada devuelve un Observable que emitirá los datos del Pokémon
    return this.http.get<Pokemon>(`${this.apiUrl}/${name}`);
  }

}
