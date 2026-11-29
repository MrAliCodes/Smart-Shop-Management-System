import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { email } from '@angular/forms/signals';
@Component({
  imports: [CommonModule,FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  loginData={
    email:'',
    password:''
  };
  showPassword=false;
  errorMsg='';
  constructor(private auth:AuthService,private router:Router){}
ngOnInit(){
  this.loginData.email='';
  this.loginData.password='';
}
onLogin(){
this.auth.login(this.loginData).subscribe({
  next:(res:any)=>{
    console.log('login succes',res);
    localStorage.setItem('isLoggedIn','true');
    
    localStorage.setItem('token',res.token);
    localStorage.setItem('role',res.role);

    this.router.navigate(['/dashboard']);
  },
  error:(err)=>{
    console.log(err);
    this.errorMsg='username ya password galat hey';
    
  }
});
}



}
