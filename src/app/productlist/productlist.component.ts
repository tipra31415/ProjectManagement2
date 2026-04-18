import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css'
})
export class ProductListComponent implements OnInit {

  products: any[] = [];

  constructor(private service:ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(id: number) {
  this.service.deleteProduct(id);
  this.products = this.service.getCurrentProducts();
}
}