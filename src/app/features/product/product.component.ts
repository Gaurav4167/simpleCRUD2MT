import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SnackBarService } from 'src/app/services/snackBarService/snack-bar.service';
import { UuIdService } from 'src/app/services/uu-id.service';
import { productsArr } from 'src/const/productData';
import { Iproduct } from 'src/models/product.model';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  @ViewChild('pNameRef') pNameRef !: ElementRef<HTMLInputElement>
  @ViewChild('priceRef') priceRef !: ElementRef<HTMLInputElement>
  @ViewChild('categoryRef') categoryRef !: ElementRef<HTMLInputElement>
  @ViewChild('contentRef') contentRef !: ElementRef<HTMLInputElement>
  @ViewChild('pathRef') pathRef !: ElementRef<HTMLInputElement>

  edit_id !: string
  isInEditMode: boolean = false
  products: Iproduct[] = productsArr
  constructor(private _uuid: UuIdService, private _snackBar: SnackBarService) { }

  ngOnInit(): void {
  }

  onAddNewProduct() {
    let newProduct: Iproduct = {
      id: this._uuid.fetchId(),
      productName: this.pNameRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
      price: +this.priceRef.nativeElement.value,
      category: this.categoryRef.nativeElement.value,
      image: this.pathRef.nativeElement.value
    }

    this.products.unshift(newProduct)
    this.pNameRef.nativeElement.value = ''
    this.contentRef.nativeElement.value = ''
    this.priceRef.nativeElement.value = ''
    this.categoryRef.nativeElement.value = ''
    this.pathRef.nativeElement.value = ''
    this._snackBar.snackBar("Product Added successfully!!!")

  }

  onEditNewProduct(product: Iproduct) {
    this.pNameRef.nativeElement.value = product.productName
    this.contentRef.nativeElement.value = product.content
    this.priceRef.nativeElement.value = String(product.price)
    this.categoryRef.nativeElement.value = product.category
    this.pathRef.nativeElement.value = product.image

    this.edit_id = product.id
    this.isInEditMode = true
  }

  onUpdateProduct(){
    let updatedProduct :  Iproduct = {
      id: this.edit_id,
      productName: this.pNameRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
      price: +this.priceRef.nativeElement.value,
      category: this.categoryRef.nativeElement.value,
      image: this.pathRef.nativeElement.value
    }

    let getIndex = this.products.findIndex(ele => ele.id === this.edit_id)
    this.products[getIndex] = updatedProduct

    // this.products.unshift(updatedProduct)
    this.pNameRef.nativeElement.value = ''
    this.contentRef.nativeElement.value = ''
    this.priceRef.nativeElement.value = ''
    this.categoryRef.nativeElement.value = ''
    this.pathRef.nativeElement.value = ''

    this.isInEditMode = false
    this.edit_id = ''
    this._snackBar.snackBar("Product updated successfully!!!")
  }

  onDeleteProduct(deletedId : string){
    let confirmation = confirm("Are you sure, you want to delete this product!!!")
    if(confirmation){
      let getIndex = this.products.findIndex(ele => ele.id === deletedId)
      this.products.splice(getIndex, 1)
      this._snackBar.snackBar("Product deleted successfully!!!")
    }
  }

}
