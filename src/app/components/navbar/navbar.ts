
import { Component, OnInit } from '@angular/core';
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

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.categoryService.getMainCategories().subscribe(res => {
      this.mainCategories = Array.isArray(res?.data) ? res.data : [];
    });

    this.categoryService.getMenCategories().subscribe(res => {
      console.log('Men Categories:', res);

      // ✅ CORRECT MAPPING
      this.menCategories = res?.data?.childCategory || [];

      console.log('FINAL MEN CATEGORIES:', this.menCategories);
    });
  }

}
