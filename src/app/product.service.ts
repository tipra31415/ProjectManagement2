import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'assets/db.json';
  private products: any[] = [];

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any[]> {
    if (this.products.length > 0) {
      return of(this.products);
    }

    return this.http.get<any[]>(this.url).pipe(
      tap(data => this.products = data)
    );
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.pid !== id);
  }

  getCurrentProducts(): any[] {
    return this.products;
  }
}