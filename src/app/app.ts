import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Estado de la página actual
  currentPage = signal<number>(0);
  
  // Número de productos por página
  readonly itemsPerPage = 6;
  
  // Lista de productos
  readonly products: Product[] = [
    {
      id: 1,
      name: 'Hamburguesa Clásica',
      description: 'Carne 100% vacuna, lechuga, tomate, cebolla, queso y salsa especial',
      price: '$10.000',
      category: 'Hamburguesas'
    },
    {
      id: 2,
      name: 'Hamburguesa Doble',
      description: 'Doble carne, doble queso, lechuga, tomate, cebolla y bacon crocante',
      price: '$10.000',
      category: 'Hamburguesas'
    },
    {
      id: 3,
      name: 'Hamburguesa BBQ',
      description: 'Carne a la parrilla, queso cheddar, cebolla caramelizada y salsa BBQ',
      price: '$10.000',
      category: 'Hamburguesas'
    },
    {
      id: 4,
      name: 'Lomito Completo',
      description: 'Bife de lomo, jamón, queso, huevo, lechuga, tomate y mayonesa',
      price: '$10.000',
      category: 'Lomitos'
    },
    {
      id: 5,
      name: 'Lomito Especial',
      description: 'Bife de lomo, jamón, queso, huevo, morrones, lechuga y salsa golf',
      price: '$10.000',
      category: 'Lomitos'
    },
    {
      id: 6,
      name: 'Lomito Simple',
      description: 'Bife de lomo, jamón, queso, lechuga y tomate',
      price: '$10.000',
      category: 'Lomitos'
    },
    {
      id: 7,
      name: 'Sándwich de Milanesa',
      description: 'Milanesa de carne, lechuga, tomate, mayonesa y limón',
      price: '$10.000',
      category: 'Sándwiches de milanesa'
    },
    {
      id: 8,
      name: 'Sándwich de Milanesa Completo',
      description: 'Milanesa de carne, jamón, queso, huevo, lechuga, tomate y mayonesa',
      price: '$10.000',
      category: 'Sándwiches de milanesa'
    },
    {
      id: 9,
      name: 'Cono de Papas',
      description: 'Papas fritas crujientes en cono, con salsa a elección',
      price: '$10.000',
      category: 'Cono de papas'
    },
    {
      id: 10,
      name: 'Cono de Papas con Cheddar',
      description: 'Papas fritas con queso cheddar derretido y bacon',
      price: '$10.000',
      category: 'Cono de papas'
    }
  ];

  // Calcular total de páginas
  readonly totalPages = computed(() => {
    return Math.ceil(this.products.length / this.itemsPerPage);
  });

  // Obtener productos de la página actual
  readonly currentPageProducts = computed(() => {
    const start = this.currentPage() * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.products.slice(start, end);
  });

  // Navegar a la página siguiente
  nextPage(): void {
    if (this.currentPage() < this.totalPages() - 1) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

  // Navegar a la página anterior
  previousPage(): void {
    if (this.currentPage() > 0) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }

  // Verificar si hay página siguiente
  get hasNextPage(): boolean {
    return this.currentPage() < this.totalPages() - 1;
  }

  // Verificar si hay página anterior
  get hasPreviousPage(): boolean {
    return this.currentPage() > 0;
  }

  // Redirigir a WhatsApp
  openWhatsApp(): void {
    const phoneNumber = '5493571577985'; // Reemplazar con el número real
    const message = encodeURIComponent('¡Hola! Quiero hacer un pedido');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  }
}

