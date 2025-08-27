import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Needed for [(ngModel)]
import { Transaction } from '../../models/transaction.model';
import { TransactionService } from '../../services/transaction.service';


@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, FormsModule],  
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.css'] 
})
export class TransactionFormComponent {

  transaction: Transaction = {
    item: '',
    category: '',
    amount: 0
  };

  constructor(private transactionService: TransactionService) { }

  onSubmit(): void {
    this.transactionService.saveTransaction(this.transaction).subscribe({
      next: (res: Transaction) => {
        console.log("Transaction saved:", res);
        alert("Transaction submitted successfully!");
        this.transaction = {
          item: '',
          category: '',
          amount: 0
        };
      },
      error: (err: any) => {
        console.error("Error saving transaction:", err);
        alert("Failed to save transaction!");
      }
    });
  }
}
