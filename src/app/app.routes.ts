import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [

 
 {path: 'cart.component', component: CartComponent},
 {path: 'product.component', component: ProductComponent}


];

