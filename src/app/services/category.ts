import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private mainCategoriesUrl =
    'https://ecomm.dotvik.com/v2kart/service/categories/mainCategories';

  private menCategoriesUrl =
    'https://ecomm.dotvik.com/v2kart/service/categories/men/tree';

  constructor(private http: HttpClient) { }

  getMainCategories(): Observable<any> {
    return this.http.get<any>(this.mainCategoriesUrl);
  }

  getMenCategories(): Observable<any> {
    return this.http.get<any>(this.menCategoriesUrl);
  }
}
