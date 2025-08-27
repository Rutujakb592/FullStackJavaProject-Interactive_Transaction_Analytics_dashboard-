import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-summary',
  standalone: true,
  imports: [],
  templateUrl: './transaction-summary.component.html',
  styleUrl: './transaction-summary.component.css'
})
export class TransactionSummaryComponent implements OnInit {

  totalRevenue: number = 0;
  totalSoldItems: number = 0;
  totalNotSoldItems: number = 0;

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadTotalRevenue();
    this.loadSoldStats();
  }

  loadTotalRevenue(): void {
    this.transactionService.getTotalRevenue().subscribe({
      next: (revenue: number) => {
        this.totalRevenue = revenue;
      },
      error: (err: any) => {
        console.error("Error fetching revenue:", err);
      }
    });
  }

  loadSoldStats(): void {
    this.transactionService.getAllTransactions().subscribe({
      next: (transactions: any[]) => {
        this.totalSoldItems = transactions.filter(tx => tx.sold).length;
        this.totalNotSoldItems = transactions.filter(tx => !tx.sold).length;
      },
      error: (err: any) => {
        console.error("Error fetching transactions:", err);
      }
    });
  }
}