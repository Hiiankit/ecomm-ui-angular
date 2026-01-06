import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  menCategories: any[] = [];
  loading = true;

  constructor(private categoryService: CategoryService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {

    const cached = this.categoryService.getCachedMenCategories();

    if (cached && cached.length) {
      this.menCategories = cached;
      this.loading = false;
      return;
    }

    this.categoryService.getMenCategories().subscribe({
      next: (res: any) => {
        console.log('HomeComponent: Received men categories', res);
        this.menCategories = res?.data?.childCategory || [];
        console.log('HomeComponent: Set categories', this.menCategories);
        this.categoryService.setCachedMenCategories(this.menCategories);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('HomeComponent: Error loading categories', err);
        this.loading = false;
      }
    });
  }
}
