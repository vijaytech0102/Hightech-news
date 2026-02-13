import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../../core/services/news.service';
import { News } from '../../shared/models/news.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categoryName: string = '';
  newsList: News[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryName = params['name'];
      this.loadNewsByCategory(this.categoryName);
    });
  }

  loadNewsByCategory(category: string): void {
    this.loading = true;
    this.error = '';
    
    // Map slug to actual category name
    const categoryMap: { [key: string]: string } = {
      'ai': 'AI',
      'web': 'Web',
      'cloud': 'Cloud',
      'mobile': 'Mobile',
      'cybersecurity': 'Cybersecurity'
    };

    const actualCategory = categoryMap[category.toLowerCase()] || category;

    // Load all news and filter by category
    this.newsService.getNews(actualCategory).subscribe({
      next: (response: any) => {
        this.newsList = response.data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading news:', err);
        this.error = 'Failed to load news for this category';
        this.loading = false;
      }
    });
  }
}
