
import { Component, OnInit, signal } from '@angular/core';

import { RouterLink, RouterOutlet ,Router} from '@angular/router';
@Component({
  imports: [RouterOutlet,RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App  {
 

constructor (private router:Router){}
logout(){
  localStorage.removeItem('isLoggedIn');
  this.router.navigate(['/login']);
}


}
