import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LuisComponent } from './luis/luis.component';
import { RouterLink } from '@angular/router';
import { RutasComponent } from './rutas/rutas.component';
import { RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet
    ,LuisComponent
    ,RouterLink
    ,RutasComponent
    ,RouterLinkActive
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'prueba_1';
}
