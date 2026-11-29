import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ProductService } from '../services/product';
@Component({
  imports: [CommonModule,FormsModule,RouterOutlet,RouterModule],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  isAdmin=localStorage.getItem('role')==='Admin';

products:any[]=[];
newProduct:any={name:'',price:'',stock:'',image:'',categoryId:''};
isEdit =false;
searchText:string='';
constructor(private productService:ProductService){}

ngOnInit(){
  this.loadProduct();
}
loadProduct(){
  this.productService.getProduct().subscribe(data=>{
    this.products=data;
  });
}
addProduct(){
  this.newProduct.price=Number(this.newProduct.price);
  this.newProduct.stock=Number(this.newProduct.stock);
  this.newProduct.categoryId=Number(this.newProduct.categoryId);
  this.productService.addProduct(this.newProduct).subscribe(()=>{
    alert('product added');
    this.loadProduct();
    this.newProduct={name:'',price:0,stock:0,image:'',categoryId:0};
  });
}
deleteProduct(Id:number){
  this.productService.deleteProduct(Id).subscribe(()=>{
    alert("delete ho gya");
    this.loadProduct();
  })
}
editProduct(p: any){
  this.newProduct={...p};
  this.isEdit=true;
}
updateProduct(){
  this.productService.updateProduct(this.newProduct.id, this.newProduct).subscribe({
    next:(res)=>console.log(res),
    error:(err)=>console.log(JSON.stringify(err.error)),
  });
}
get filteredProducts(){
  if (!this.searchText){
    return this.products;
  }
  return this.products.filter(p=>
    (p.name || '').toLowerCase().includes(this.searchText.toLowerCase())
  );
}




























}
