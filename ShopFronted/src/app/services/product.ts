import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})
export class ProductService {

    private apiUrl='https://localhost:7159/api/Product'

constructor(private http:HttpClient){}

getProduct():Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl);
}

addProduct(product:any):Observable<any>{
    return this.http.post(this.apiUrl,product);
}
deleteProduct(Id:number){
    return this.http.delete(this.apiUrl+'/'+Id);
}
updateProduct(id:number,data:any){
    return this.http.put(`https://localhost:7159/api/Product/${id}`,data);
}
}
