import { Routes } from '@angular/router';
import { LuisComponent } from './luis/luis.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';
//import {CounterPageComponent} from './pages/contador/contador-page.component';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page.component';

export const routes: Routes = [
    { path: '', component: LuisComponent },
    {
    path: 'hero',
    component: HeroPageComponent,
  },

   {
    path: '',
    component: CounterPageComponent,
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent,
  },
  
    

];
