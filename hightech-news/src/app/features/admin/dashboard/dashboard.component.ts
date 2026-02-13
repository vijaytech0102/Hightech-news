import { Component, OnInit } from '@angular/core';
import { NewsService } from '../../../core/services/news.service';
import { AuthenticationService } from '../../../core/services/authentication.service';
import { News } from '../../../shared/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  articles: News[] = [];
  filteredArticles: News[] = [];
  loading = false;
  error: string = '';
  searchTerm: string = '';
  editingId: string | null = null;
  showForm = false;

  formData = {
    title: '',
    description: '',
    content: '',
    category: '',
    author: '',
    imageUrl: ''
  };

  constructor(
    private newsService: NewsService,
    private authService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading = true;
    this.error = '';
    this.newsService.getAllNewsForAdmin().subscribe({
      next: (data) => {
        this.articles = data;
        this.filteredArticles = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load articles';
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    if (!this.searchTerm) {
      this.filteredArticles = this.articles;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredArticles = this.articles.filter(article =>
      article.title.toLowerCase().includes(term) ||
      article.description.toLowerCase().includes(term) ||
      article.category.toLowerCase().includes(term)
    );
  }

  resetForm(): void {
    this.formData = {
      title: '',
      description: '',
      content: '',
      category: '',
      author: '',
      imageUrl: ''
    };
    this.editingId = null;
  }

  openForm(article?: News): void {
    if (article) {
      this.editingId = String(article.id);
      this.formData = {
        title: article.title,
        description: article.description,
        content: article.content,
        category: article.category,
        author: article.author,
        imageUrl: article.imageUrl
      };
    } else {
      this.resetForm();
    }
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  onSubmit(): void {
    if (!this.formData.title || !this.formData.description || !this.formData.content ||
        !this.formData.category || !this.formData.author || !this.formData.imageUrl) {
      this.error = 'All fields are required';
      return;
    }

    this.loading = true;
    this.error = '';

    const newsData = {
      title: this.formData.title,
      description: this.formData.description,
      content: this.formData.content,
      category: this.formData.category,
      author: this.formData.author,
      imageUrl: this.formData.imageUrl,
      publishedDate: new Date().toISOString()
    };

    if (this.editingId) {
      // Update existing article
      this.newsService.updateNews(Number(this.editingId), newsData).subscribe({
        next: (updatedArticle) => {
          this.loading = false;
          const index = this.articles.findIndex(a => String(a.id) === this.editingId);
          if (index > -1) {
            this.articles[index] = updatedArticle;
          }
          this.onSearchChange();
          this.closeForm();
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Failed to update article';
        }
      });
    } else {
      // Create new article
      this.newsService.createNews(newsData).subscribe({
        next: (newArticle) => {
          this.loading = false;
          this.articles.unshift(newArticle);
          this.onSearchChange();
          this.closeForm();
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Failed to create article';
        }
      });
    }
  }

  deleteArticle(id: string | number, title: string): void {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      this.loading = true;
      this.newsService.deleteNews(Number(id)).subscribe({
        next: () => {
          this.loading = false;
          this.articles = this.articles.filter(a => String(a.id) !== String(id));
          this.onSearchChange();
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Failed to delete article';
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}



