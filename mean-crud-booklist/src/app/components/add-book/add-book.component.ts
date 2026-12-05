import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../../service/crud.service';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent {
  saving = false;
  error = '';
  bookForm = this.fb.group({
    isbn: ['', Validators.required], title: ['', Validators.required],
    author: ['', Validators.required], description: ['', Validators.required],
    published_year: ['', Validators.required], publisher: ['', Validators.required]
  });
  constructor(private fb: FormBuilder, private service: CrudService, private router: Router) {}
  onSubmit(): void {
    if (this.bookForm.invalid || this.saving) return;
    this.saving = true;
    this.error = '';
    this.service.AddBook(this.bookForm.getRawValue() as any).subscribe({
      next: () => this.router.navigateByUrl('/books-list'),
      error: () => { this.error = 'Could not save the book. Check the fields and try again.'; this.saving = false; }
    });
  }
}
