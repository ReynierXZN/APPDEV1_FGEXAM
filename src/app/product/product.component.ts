import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: true,
  selector: 'app-product',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  searchTerm: string = '';

  product = [
    { id: 1, name: "Laptop", price: 100 },
    { id: 2, name: "Mouse", price: 20 },
    { id: 3, name: "Keyboard", price: 50},
    { id: 4, name: "Headset", price: 5120}



  ];
    filteredProducts() {
      return this.product.filter(item =>
     !this.searchTerm || JSON.stringify(item).includes(this.searchTerm)
      )
    }

    }

   
