import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { compileHmrInitializer, emitDistinctChangesOnlyDefaultValue } from '@angular/compiler';
import { Component } from '@angular/core';
import { tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule,FormsModule,HttpClientModule,RouterModule],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {


users:any[]=[];
newUser:any={name:'',address:'',email:'',password:''};


editUser:any=null;
editName='';editAddress='';editEmail='';editPassword='';

constructor(private http:HttpClient){
  this.loadUsers();
}


loadUsers(){
  this.http.get<any>(`https://localhost:7159/api/User`).subscribe((d:any)=>{
    this.users=d.$values ?? d;
  });
}

addUser(){
  this.http.post(`https://localhost:7159/api/User`,this.newUser).subscribe(()=>{
    this.loadUsers();
    this.newUser={name:'',address:'',amail:'',password:''};

  });
}

startEdit(u:any){
  this.editUser=u;
  this.editName=u.name;
this.editAddress=u.address;
this.editEmail=u.email;
this.editPassword=u.password;

}
updateUser(id:number){

this.http.put(`https://localhost:7159/api/User/${id}`,{id:id,name:this.editName,address:this.editAddress,email:this.editEmail,password:this.editPassword}).subscribe(()=>{
this.editUser=null;
this.loadUsers();
});
}


deleteUser(id:number){

    this.http.delete(`https://localhost:7159/api/User/${id}`).subscribe(()=>
    this.loadUsers());

  }
  }


