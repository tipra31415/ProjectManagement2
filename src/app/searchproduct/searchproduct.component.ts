import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-search-product',
  standalone: true,
  templateUrl: './searchproduct.component.html',
  imports:[CommonModule,FormsModule]
})
export class SearchProductComponent implements OnInit {

  products: any[] = [];
  filteredProducts: any[] = [];

  searchText: string = '';

  constructor(private service:ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data;
    });
  }

  onInputChange() {
  if (!this.searchText || this.searchText.trim() === '') {
    this.filteredProducts = this.products;
  }
}

search() {
  const text = this.searchText.trim().toLowerCase();

  if (!text) {
    this.filteredProducts = this.products;
    return;
  }

  this.filteredProducts = this.products.filter(p =>
    p.pname.toLowerCase().includes(text)
  );
}
}