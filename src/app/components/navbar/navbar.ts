import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit {

  mainCategories: any[] = [];
  menCategories: any[] = [];
  showMenDropdown = false;
  isMobileMenuOpen = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  constructor(private categoryService: CategoryService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {

    this.categoryService.getMainCategories().subscribe((res: any) => {
      this.mainCategories = res?.data || [];
      this.cdr.detectChanges();
    });

    this.categoryService.loadMenCategories();

    this.categoryService.menCategories$.subscribe((data: any[]) => {
      this.menCategories = data;
      this.cdr.detectChanges();
    });
  }
}
