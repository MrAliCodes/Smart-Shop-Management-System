import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule,FormsModule,HttpClientModule,RouterModule],
  selector: 'app-customers',
  styleUrl: './customers.css',
  templateUrl: './customers.html',
})
export class Customers  {
  isAdmin=localStorage.getItem('role')==='Admin';


customers:any[]=[];
newCustomer:any={name:'',phone:''};
editCustomer:any=null;
editName=''; editPhone='';

constructor(private http:HttpClient){this.loadCustomers();}

loadCustomers(){
  this.http.get<any>(`https://localhost:7159/api/Customer`).subscribe((d:any)=>{
    this.customers=d.$values ?? d;
  });
}

addCustomers(){
  this.http.post(`https://localhost:7159/api/Customer`,this.newCustomer).subscribe(()=>{
    this.loadCustomers();
    this.newCustomer={name:'',phone:''};
  });
}


startEdit(c:any){
  this.editCustomer=c;
  this.editName=c.name; this.editPhone=c.phone;
}

updateCustomer(id:number){
  this.http.put(`https://localhost:7159/api/Customer/${id}`,{id:id,name:this.editName,phone:this.editPhone}).subscribe(()=>{
    this.editCustomer=null;this.loadCustomers();
  });
}

deleteCustomer(id:number){
    this.http.delete(`https://localhost:7159/api/Customer/${id}`).subscribe(()=>
    this.loadCustomers());

  }
}


