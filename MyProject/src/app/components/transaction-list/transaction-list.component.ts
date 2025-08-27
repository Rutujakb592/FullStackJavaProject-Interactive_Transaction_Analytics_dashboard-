import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction.model';
import { TransactionService } from '../../services/transaction.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transaction-list',
   standalone: true,
    imports: [CommonModule, FormsModule], 
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent implements OnInit {

  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];

  searchText: string = '';
  selectedCategory: string = '';
  selectedPriceRange: string = '';

  categories: string[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.transactionService.getAllTransactions().subscribe({
      next: (data) => {
        this.transactions = data;
        this.filteredTransactions = data;

        // Extract unique categories from the data
        this.categories = [...new Set(data.map(t => t.category))];
      },
      error: (err) => {
        console.error('Error fetching transactions:', err);
      }
    });
  }

  applyFilter(): void {
    this.filteredTransactions = this.transactions.filter(t => {
      const matchesSearch =
        this.searchText === '' ||
        t.item.toLowerCase().includes(this.searchText.toLowerCase()) ||
        t.category.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCategory = this.selectedCategory === '' || t.category === this.selectedCategory;

      let matchesPrice = true;
      if (this.selectedPriceRange !== '') {
        const [min, max] = this.selectedPriceRange.split('-').map(Number);
        matchesPrice = t.amount >= min && t.amount <= max;
      }

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }
}
