import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Home } from './pages/home/home';
import { Membership } from './pages/membership/membership';
import { Rental } from './pages/rental/rental';
import { Games } from './pages/games/games';
import { Catalog } from './pages/shop/catalog/catalog';
import { Cart } from './pages/shop/cart/cart';
import { Checkout } from './pages/shop/checkout/checkout';
import { AdminRequests } from './pages/admin/requests/requests';
import { AdminOrders } from './pages/admin/orders/orders';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
      { path: 'membership', component: Membership },
      { path: 'rental', component: Rental },
      { path: 'games', component: Games },
      {
        path: 'shop',
        children: [
          { path: '', component: Catalog },
          { path: 'cart', component: Cart },
          { path: 'checkout', component: Checkout },
        ],
      },
      {
        path: 'admin',
        children: [
          { path: 'requests', component: AdminRequests },
          { path: 'orders', component: AdminOrders },
        ],
      },
      { path: '**', redirectTo: '' },
    ],
  },
];
