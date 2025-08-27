import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.css']
})
export class BarChartComponent implements OnInit {
  isBrowser: boolean;

  barChartType: string = 'bar';

  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Monthly Sales Distribution (in %)'
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Months'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Sales (%)'
        },
        ticks: {
          callback: (value) => `${value}%`
        }
      }
    }
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private transactionService: TransactionService
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.transactionService.getMonthlySales().subscribe(data => {
      const total = data.reduce((sum, item) => sum + item.sales, 0);
      const labels = data.map(item => item.month);
      const values = data.map(item => +(item.sales * 100 / total).toFixed(2));

      this.barChartData = {
        labels,
        datasets: [{
          label: 'Sales Percentage',
          data: values,
          backgroundColor: '#42A5F5'
        }]
      };
    });
  }
}