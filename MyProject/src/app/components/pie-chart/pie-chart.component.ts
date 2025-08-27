import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ChartOptions, ChartData } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.css']
})
export class PieChartComponent implements OnInit {
  isBrowser: boolean;

  pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };

  pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Category-wise Sales Distribution'
      }
    }
  };

  constructor(
    private transactionService: TransactionService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.loadPieChartData();
    }
  }

  loadPieChartData(month?: string): void {
    this.transactionService.getCategoryDistribution(month).subscribe(data => {
      const total = Object.values(data).reduce((sum, count) => sum + count, 0);
      const labels = Object.keys(data);
      const percentages = Object.values(data).map(count => +(count * 100 / total).toFixed(2));

      this.pieChartData = {
        labels,
        datasets: [{
          data: percentages,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
        }]
      };
    });
  }
}
