import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private menCache: any[] | null = null;

  private menCategoriesSubject = new BehaviorSubject<any[]>([]);
  menCategories$ = this.menCategoriesSubject.asObservable();

  constructor(private http: HttpClient) { }

  getMainCategories(): Observable<any> {
    return this.http.get(
      'https://ecomm.dotvik.com/v2kart/service/categories/mainCategories'
    );
  }

  getMenCategories(): Observable<any> {
    return this.http.get(
      'https://ecomm.dotvik.com/v2kart/service/categories/men/tree'
    );
  }


  loadMenCategories(): void {
    console.log('CategoryService: loadMenCategories called');
    this.getMenCategories().subscribe({
      next: (response: any) => {
        console.log('CategoryService: API Response received', response);
        const data = response?.data;
        const list = data?.subCategory || data?.childCategory || (Array.isArray(data) ? data : []);

        console.log('CategoryService: Updating subject with', list);
        this.menCategoriesSubject.next(list);
      },
      error: (err) => {
        console.error('CategoryService: Failed to load men categories', err);
      }
    });
  }

  getCachedMenCategories(): any[] | null {
    return this.menCache;
  }

  setCachedMenCategories(data: any[]): void {
    this.menCache = data;
  }
}
