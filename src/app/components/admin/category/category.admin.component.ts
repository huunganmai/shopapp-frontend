import { Component, OnInit } from '@angular/core';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category.service';
import { Router } from '@angular/router';
import { ApiResponse } from '../../../response/api.response';

@Component({
    selector: 'app-category',
    templateUrl: './category.admin.component.html',
    styleUrl: './category.admin.component.scss'
})
export class CategoryAdminComponent implements OnInit {
    categories: Category[] = [];

    constructor(private categoryService: CategoryService, private router: Router) {
    }

    ngOnInit(): void {
        this.getCategories(0, 100);
    }

    getCategories(page: number, limit: number) {
        this.categoryService.getCategories(page, limit).subscribe({
            next: (response: ApiResponse) => {
                this.categories = response.data;
            },
            complete: () => {
            },
            error: (error: any) => {
                console.error("Can't get categories: ", error);
            }
        });
    }

    insertCategory() {
        this.router.navigate(['/admin/categories/insert']);
    }

    updateCategory(id: number) {
        this.router.navigate(['/admin/categories/update', id]);
    }

    deleteCategory(id: number) {
        this.categoryService.deleteCategory(id).subscribe({
            next: (response: ApiResponse) => {
                alert('Xóa thành công');
                location.reload();
            },
            complete: () => {
            },
            error: (error: any) => {
                console.error("Can't delete category: ", error);
            }
        });
    }
}
