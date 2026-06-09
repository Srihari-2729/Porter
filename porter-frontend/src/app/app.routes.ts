import { AuthGuard } from './auth.guard';
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { EnterpriseComponent } from './enterprise/enterprise.component';
import { DriverComponent } from './driver/driver.component';
import { SupportComponent } from './support/support.component';
import { TruckComponent } from './truck/truck.component';
import { BikeComponent } from './bike/bike.component';
import { PackersComponent } from './packer/packer.component';
import { IntercityComponent } from './intercity/intercity.component';
import { TruckFareComponent } from './truck-fare/truck-fare.component';
import { BikeFareComponent } from './bike-fare/bike-fare.component';
import { PackersFareComponent } from './packer-fare/packer-fare.component';
import { IntercityFareComponent } from './intercity-fare/intercity-fare.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { AdminGuard } from '../app/admin.guard';
import { MyOrdersComponent } from './my-orders/my-orders.component';

export const routes: Routes = [
    {path:'', component:HomeComponent},
    {path:'login',component:LoginComponent},
    {path:'register',component:RegisterComponent},
    {path: 'enterprise', component:EnterpriseComponent},
    {path: 'driver', component:DriverComponent},
    {path: 'support', component:SupportComponent},
    {path: 'truck',component:TruckComponent},
    {path: 'bike', component:BikeComponent},
    {path: 'packers',component:PackersComponent},
    {path: 'intercity', component:IntercityComponent},
    {path: 'truck-fare',component: TruckFareComponent,canActivate:[AuthGuard]},
    {path:'bike-fare',component:BikeFareComponent,canActivate: [AuthGuard]},
    {path: 'packers-fare', component:PackersFareComponent,canActivate:[AuthGuard]},
    {path: 'intercity-fare', component:IntercityFareComponent,canActivate:[AuthGuard]},
    { path: 'admin', component: AdminPanelComponent, canActivate: [AdminGuard] },
    {path:'my-orders',component:MyOrdersComponent}

];
