import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ThisReceiver, TmplAstSwitchBlockCaseGroup } from '@angular/compiler';
import { afterNextRender, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
@Component({
  imports: [CommonModule,FormsModule,RouterModule,HttpClientModule],
  selector: 'app-sales',
  styleUrl: './sales.css',
  templateUrl: './sales.html',
})
export class Sales implements OnInit{
  isAdmin=localStorage.getItem('role')==='Admin';
Sales:any[]=[];
newSale:any={id:0, date:'',total:'', customerId:0,customer:null,product:'',quantity:'',paymentMethod:''};
editSale:any=null;
editTotal:any=0;
customers:any[]=[];
products:any[]=[];
selectedItems:any[]=[];
tempCustomerId:any;
tempProductId:any=0;
tempQuantity:any=1;
isSaving=false;
constructor(private http:HttpClient){}
ngOnInit(){
  this.loadSales();
  this.http.get<any>(`https://localhost:7159/api/Customer`).subscribe((d:any)=>{
    this.customers=d.$values ??d;
  });
  this.http.get<any>(`https://localhost:7159/api/Product`).subscribe((d:any)=>{
    this.products=d.$values??d;
  }); 
}
loadSales(){
  this.http.get<any>(`https://localhost:7159/api/Sale`).subscribe((d:any)=>{
    this.Sales=(d.$values ?? d).reverse();
    console.log(this.Sales);
  });
}
loadProducts(){
  this.http.get<any>('https://localhost:7159/api/Product').subscribe((d:any)=>{
    this.products=d.$values??d;
  });
}

addItem(){
  console.log('temProductId:',this.tempProductId);
  console.log('products:',this.products);
  let p=this.products.find((x:any)=>x.id==this.tempProductId||x.productId==this.tempProductId);
  if(!p){
    let already=0;
    for(let it of this.selectedItems){
      if(it.productId==p.id) already+=Number(it.quantity);

    }
    let stock =p.stock??p.quantity??p.stockQuantity??p.availableStock??0;
    if(stock<Number(this.tempQuantity)+already){
      alert('Stock are Finished'+stock+'left');
      return
    }
    alert('firsit select product');
    return;
  }
  if((p.stock??p.quantity??0)<Number(this.tempQuantity)){
    alert('Stock is Finished'+(p.stock??p.quantity??0)+'left')
    return;
  }
  this.selectedItems.push({
    productId:p.id||p.productId,
    name:p.name,
    price:p.price,
    quantity:Number(this.tempQuantity)
  });
    console.log(this.selectedItems);
  this.tempProductId=0;
  this.tempQuantity=1;
}
SaveAllSales() {
  if(this.isSaving){
    return;}
  if(!this.tempCustomerId){
    alert();
    this.isSaving=false;
    return; }
  this.isSaving=true;
  console.log(this.tempCustomerId);
  if (!this.tempCustomerId){
    alert();
    this.isSaving=false;
    return;}
  if(this.selectedItems.length===0){
    alert();
    this.isSaving=false;
    return; }
  let savedCount=0;
  const billId=crypto.randomUUID();
  for (let item of this.selectedItems){
    let p:any=this.products.find((x:any)=>(x.id==item.productId||x.id==item.id));
    let stock=p?(p.stock??p.quantity??0):0;
    if(stock<Number(item.quantity)){
      alert('Stock are Finished!'+item.name+'only'+stock+'left');
      this.isSaving=false;
      return;
    }
const saleToSave={
  date:new Date().toISOString().split('T')[0],
  total:item.price*item.quantity,
  customerId:Number(this.tempCustomerId),
  productId:item.productId||item.id,
  quantity:item.quantity,
  paymentMethod:this.newSale.paymentMethod,billId:billId};
console.log('send kar raha hey',saleToSave);
this.http.post(`https://localhost:7159/api/Sale`,saleToSave).subscribe({
  next:()=>{
    savedCount++;
    if(savedCount===this.selectedItems.length){
      this.selectedItems=[];
      this.tempCustomerId=null;
      this.tempProductId=0;
      this.tempQuantity=1;
      
      
this.isSaving=false;

      this.loadSales();
      this.loadProducts();
      alert(); }
    error:(err:any)=>{
      console.log(err);  
    }}});}}
addSale(){
  let p2:any=this.products.find((x:any)=>x.id==Number(this.newSale.productId));
  let stock2=p2?(p2.stock??p2.quantity??0):0;
  if(stock2<Number(this.newSale.quantity)){
    alert('Stock are Finished'+stock2+'left');
    return;
  }
  let myDate=this.newSale.date?new Date(this.newSale.date).toISOString():new Date().toISOString();
  const dataTosend={
        date:myDate,
    total:Number(this.newSale.total),
    customerId:Number(this.newSale.customerId),
    productId:Number(this.newSale.productId),
    quantity:Number(this.newSale.quantity),
    paymentMethod:this.newSale.paymentMethod
  };
this.http.post(`https://localhost:7159/api/Sale`,dataTosend).subscribe({
  next:(d:any)=>{
    alert('added');
    this.loadSales();
  },
  error:(err:any)=>{
      alert('erreor'+JSON.stringify(err.error));   
  }
});
}
deleteSale(billId:string) {
  if (!confirm())
    return;
  this.http.delete(`https://localhost:7159/api/Sale/${billId}`).subscribe({
    next: () => {
      this.loadSales();
    },
    error: (err) => {
      console.log(err);
    }
  });
}
startEdit(s:any){
  this.editSale=s;
  this.editTotal=s.total ?? s.Total;
}
updateSale(id:any){
  let obj={id:id,date:this.editSale.date,total:this.editTotal,customerId:this.editSale.customerId};
  this.http.put(`https://localhost:7159/api/Sale/${id}`,obj).subscribe(()=>{
    this.editSale=null;
    this.loadSales();
  }); 
}
getCustomerName(id:any){
  let c=this.customers?.find((x:any)=>
    x.id==id || x.customerId==id ||x.Id==id ||x.CustomerId==id
);
  return c?(c.name||c.customerName||c.Name||c.CustomerName||id):id;
}
getProductName(id:any){
  let p=this.products?.find((x:any)=>
    x.id==id||x.productId==id||x.Id==id||x.ProductId==id
);
  return p?(p.name||p.productName||p.Name||p.ProductName||id):'no product';
}

}
