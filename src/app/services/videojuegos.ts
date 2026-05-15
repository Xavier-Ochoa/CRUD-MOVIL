import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export interface Videojuego {
  id?: number;
  titulo: string;
  plataforma: string;
  precio: number;
  stock: number;
  categoria?: string;
  imagen_url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class VideojuegosService {

  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseKey
    );
  }

  async listar(): Promise<Videojuego[]> {
    const { data, error } = await this.supabase
      .from('videojuegos')
      .select('*')
      .order('id', { ascending: false });
    if (error) { console.error('Error al listar:', error); throw error; }
    return data as Videojuego[];
  }

  async obtenerPorId(id: number): Promise<Videojuego> {
    const { data, error } = await this.supabase
      .from('videojuegos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) { console.error('Error al obtener:', error); throw error; }
    return data as Videojuego;
  }

  async crear(videojuego: Videojuego) {
    const { data, error } = await this.supabase
      .from('videojuegos')
      .insert(videojuego)
      .select();
    if (error) { console.error('Error al crear:', error); throw error; }
    return data;
  }

  async actualizar(id: number, videojuego: Videojuego) {
    const { data, error } = await this.supabase
      .from('videojuegos')
      .update(videojuego)
      .eq('id', id)
      .select();
    if (error) { console.error('Error al actualizar:', error); throw error; }
    return data;
  }

  async eliminar(id: number) {
    const { error } = await this.supabase
      .from('videojuegos')
      .delete()
      .eq('id', id);
    if (error) { console.error('Error al eliminar:', error); throw error; }
    return true;
  }

}
