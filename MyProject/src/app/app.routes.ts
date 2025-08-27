// routes.ts (maybe app.routes.ts or routes.ts)
import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';
import { TransactionListComponent } from './components/transaction-list/transaction-list.component';
import { TransactionSummaryComponent } from './components/transaction-summary/transaction-summary.component';
import { BarChartComponent } from './components/bar-chart/bar-chart.component';
import { PieChartComponent } from './components/pie-chart/pie-chart.component';
import { TransactionDashboardComponent } from './components/transaction-dashboard/transaction-dashboard.component';

export const routes: Routes = [
  {
  path: 'dashboard',
  component: DashboardLayoutComponent,
  children: [
    { path: 'form', component: TransactionFormComponent },
    { path: 'list', component: TransactionListComponent },
    { path: 'dashboard', component: TransactionDashboardComponent },
    { path: 'bar', component: BarChartComponent },
    { path: 'pie', component: PieChartComponent },
    { path: 'summary', component: TransactionSummaryComponent },
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
  ]
}
,
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
