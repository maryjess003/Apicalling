import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';


@Component({
  selector: 'app-product',
  
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  product:any[]=[];

  constructor(private apiservice:Apiservice){}

  
  ngOnInit(){
    this.apiservice.getProduct().subscribe((data:any)=> {
      this.product=data;
    


  });

}
}
