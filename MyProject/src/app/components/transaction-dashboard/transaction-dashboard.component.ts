import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transaction-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule, FormsModule],
  templateUrl: './transaction-dashboard.component.html',
  styleUrls: ['./transaction-dashboard.component.css'] 
})
export class TransactionDashboardComponent implements OnInit {
  transactions: any[] = [];
  filteredTransactions: any[] = [];
  selectedMonth: string = 'April';
  searchText: string = '';

  months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.fetchTransactions();
  }

  fetchTransactions(): void {
    this.transactionService.getAllTransactions().subscribe(data => {
      this.transactions = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredTransactions = this.transactions
      .filter(tx => {
        const month = new Date(tx.timestamp).toLocaleString('default', { month: 'long' });
        return month === this.selectedMonth;
      })
      .filter(tx =>
        tx.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
        tx.category.toLowerCase().includes(this.searchText.toLowerCase())
      );
  }

  onMonthChange(): void {
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }
}
