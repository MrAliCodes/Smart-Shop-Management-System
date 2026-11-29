import { CommonModule } from '@angular/common';
import { HttpClient} from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule,RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  isAdmin=localStorage.getItem('role')==='Admin';

dashboard:any={

totalProducts:0,
totalCategories:0,
totalSales:0,
lowStock:0,
totalUsers:0,
totalSaleAmount:0

};
lowStockProducts:any[]=[];
constructor(private http:HttpClient){}
ngOnInit(){
  this.loaddashboard();
  this.loadLowStock();
}

loaddashboard(){
  this.http.get<any>('https://localhost:7159/api/dashboard').subscribe({
    next:(data:any)=>{
      console.log(data);
      const d=Array.isArray(data)?data[0]:data;
  
      this.dashboard={
      totalProducts:data.totalProducts??data.totalProducts??0,
      totalCategories:data.totalCategories??data.totalCategories ?? 0,
      totalSales:data.Totalsale ?? data.totalAmount ?? data.totalSaleAmount ??0,
      lowStock:data.lowStock?? data.lowStock??0,
      totalUsers:data['Total:User']??data.totalUsers??data.totalUsers??0,
      totalSaleAmount:data.totalSaleAmount??data.totalSaleAmount??data.totalSaleAmount??0

      };
      
    },
    error:(err)=>{
      console.log(err);
      
    }
  });
}


loadLowStock(){


this.http.get<any>(`https://localhost:7159/api/Product`).subscribe({
  next:(data:any)=>{
    let products=data.$values||data;
    this.lowStockProducts=products.filter((p:any)=>{
      let s=p.stock??p.Stock??p.quantity??p.Quantity??0;
      return s<=10;
    });
    console.log('low stock list',this.lowStockProducts);
    
  }
})















}











}
