import { Routes } from '@angular/router';
import { SearchProductComponent} from './searchproduct/searchproduct.component';
import { ProductListComponent } from './productlist/productlist.component';

export const routes: Routes = [
    {path:'',redirectTo:'search',pathMatch:'full'},
    {path:'search',component:SearchProductComponent},
    {path:'products',component:ProductListComponent}
];
