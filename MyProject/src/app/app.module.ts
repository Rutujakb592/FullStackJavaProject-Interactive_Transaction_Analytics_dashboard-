import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { AppComponent } from './app.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';
import { TransactionListComponent } from './components/transaction-list/transaction-list.component';
import { TransactionSummaryComponent } from './components/transaction-summary/transaction-summary.component';
import { CommonModule } from '@angular/common';
import { BarChartComponent } from './components/bar-chart/bar-chart.component';
import { PieChartComponent } from './components/pie-chart/pie-chart.component';
import { TransactionDashboardComponent } from './components/transaction-dashboard/transaction-dashboard.component';
import { routes } from './app.routes';
import { RouterModule } from '@angular/router';
import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout.component';



@NgModule({
  declarations: [
    AppComponent,
    DashboardLayoutComponent,
    TransactionFormComponent,
    TransactionListComponent,
    BarChartComponent,
    PieChartComponent, 
    TransactionDashboardComponent,
    TransactionSummaryComponent
  ],
  imports: [
    routes,
    BrowserModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule, 
    RouterModule,
    
    //HttpClientModule
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
