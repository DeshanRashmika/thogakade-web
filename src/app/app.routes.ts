import { Routes } from '@angular/router';
import { Dashboard } from './page/dashboard/dashboard';
import { Customer } from './page/dashboard/customer/customer';
import { Item } from './page/dashboard/item/item';
import { Login } from './page/login/login';
import { Contact } from './page/contact/contact';
import { About } from './page/about/about';
import { Services } from './page/services/services';
import { Order } from './page/dashboard/order/order';
import { Home } from './page/home/home';
import { DashboardRoot } from './page/dashboard/dashboard-root/dashboard-root';

export const routes: Routes = [
    {
        path: 'dashboard',
        component: Dashboard,
        children: [
            {
                path: '',
                component: DashboardRoot
            },
            {
                path: 'customer',
                component: Customer
            },
            {
                path: 'item',
                component: Item
            },
            {
                path: 'order',
                component: Order
            },
            {
                path: 'services',
                component: Services
            },
            {
                path: 'contact',
                component: Contact
            },
        ]
    },

    {
        path: 'login',
        component: Login
    },
    {
        path: 'about',
        component: About
    },

    {
        path: '',
        component: Home,
        
    },
    {
        path: 'home',
        component: Home
    }
];
