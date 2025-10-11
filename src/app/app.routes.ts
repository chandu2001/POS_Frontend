import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';
import { ProductsComponent } from './pages/products/products.component';
import { BillingComponent } from './pages/billing/billing.component';
import { SalesComponent } from './pages/sales/sales.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { roleGuard } from './guards/role.guard';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
  { path: '', pathMatch: 'full', redirectTo: 'billing' },
  { path: 'products', component: ProductsComponent, canActivate: [authGuard, roleGuard('manager')] },
  { path: 'billing', component: BillingComponent, canActivate: [authGuard] },
  { path: 'order-list', loadComponent: () => import('./pages/orders/orders.component').then(m => m.OrdersComponent), canActivate: [authGuard] },
  { path: 'tables', loadComponent: () => import('./pages/tables/tables.component').then(m => m.TablesComponent), canActivate: [authGuard] },
  { path: 'sales', component: SalesComponent, canActivate: [authGuard, roleGuard('manager')] },
  { path: 'reports', component: ReportsComponent, canActivate: [authGuard, roleGuard('manager')] }
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '' }
];
