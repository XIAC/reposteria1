import { Component } from '@angular/core';
import { PokService } from '../../services/pok-service';
import { Pokemon } from '../../modelos/item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {
  pokemons: Pokemon[] = [];
  loading = true;
  constructor(private pokemonService: PokService) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons(30).subscribe({
      next: (data: Pokemon[]) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar Pokémon:', err);
        this.loading = false;
      }
    });
  }
}
