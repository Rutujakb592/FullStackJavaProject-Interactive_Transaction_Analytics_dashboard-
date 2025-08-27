import { Injectable } from '@angular/core';
import { HttpClient, provideHttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {


  private apiUrl = 'http://localhost:8080/api/transactions';

  constructor(private http: HttpClient) {}

  //  POST: Save a new transaction
  saveTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, transaction);
  }

  //  GET: Get all transactions
  getAllTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl);
  }

  // GET: Total revenue
  getTotalRevenue(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/total-revenue`);
  }

  //Bar chart
  getBarChartData(month: string): Observable<any> {
    return this.http.get(`/api/chart/bar?month=${month}`);
  }

  getMonthlySales(): Observable<{ month: string, sales: number }[]> {
    return this.http.get<{ month: string, sales: number }[]>(`${this.apiUrl}/monthly-sales`);
  }

  //pie chart
  getCategoryDistribution(month?: string): Observable<{ [category: string]: number }> {
    let url = `${this.apiUrl}/category-distribution`;
    if (month) {
      url += `?month=${month}`;
    }
    return this.http.get<{ [category: string]: number }>(url);
  }
  
  

}
