import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  imports: [FormsModule,CommonModule,RouterModule],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit{
  isAdmin=localStorage.getItem('role')==='Admin';
  categories:any[]=[];
  newCategory:any={name:''};

  constructor(private http:HttpClient){}
  ngOnInit(){
    this.loadCategories();
    
  }
  loadCategories(){
    this.http.get<any>(`https://localhost:7159/api/Category`).subscribe({
    next:(data)=>{
      this.categories=data.$values || data;
    },
    error:(err)=>{
      console.log(err);
      
    }
    });
  }

addCategory(){
  this.http.post(`https://localhost:7159/api/Category`,this.newCategory).subscribe(()=>{
    this.newCategory={name:''};
    this.loadCategories();
  });
}

deleteCategory(id:number){
  this.http.delete(`https://localhost:7159/api/Category/${id}`).subscribe(()=>{
    this.loadCategories();
  });
}

refresh(){
  this.loadCategories();
}

}
