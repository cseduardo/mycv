import { Component, inject } from '@angular/core';
import { Header } from '../models/Header/header'; // Verifica tu ruta
import { HeaderService } from '../services/header-service/header.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [], // Si usas *ngIf o *ngFor en el HTML, necesitarás agregar CommonModule aquí
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  header: Header = new Header();
  
  // Inyectamos el servicio
  public headerService = inject(HeaderService);

  constructor() {
    console.log(this.headerService.accesoHeader);

    // Nos suscribimos a los datos
    this.headerService.getHeader().subscribe({
      next: (data) => {
        console.log('Datos de Firebase:', data);
        // Si hay datos, tomamos el primero (como en tu tutorial)
        if (data && data.length > 0) {
          this.header = data[0];
          console.log('Header cargado:', this.header);
        }
      },
      error: (err) => {
        console.error('Error al cargar los datos:', err);
      }
    });
  }
}