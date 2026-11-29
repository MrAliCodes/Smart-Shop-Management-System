import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Product } from './product/product';
import { Categories } from './categories/categories';
import { Sales } from './sales/sales';
import { Customers } from './customers/customers';
import { Users } from './users/users';
import { Login } from './login/login';
import { authGuard } from './auth.guard';


export const routes: Routes = [
{path:'login',component:Login},
    {path:'product',component:Product,canActivate:[authGuard]},
    {path:'dashboard',component:Dashboard,canActivate:[authGuard]},
    {path:'categories',component:Categories,canActivate:[authGuard]},
    {path:'sales',component:Sales,canActivate:[authGuard]},
    {path:'customer',component:Customers,canActivate:[authGuard]},
    {path:'users',component:Users,canActivate:[authGuard]},
    
    {path:'',redirectTo:'/login',pathMatch:'full'},
];
