import { Page,Locator } from "@playwright/test"

export default class CartPage{
  readonly page: Page
  readonly cartLink: Locator
  readonly cartItems: Locator
  readonly product: Locator
     


 constructor(page:Page){
   this.page= page
   this.cartLink = this.page.getByRole('link', { name: 'Cart' })
   this.cartItems = this.page.locator('.cart_product')
   this.product = this.page.locator('tr')
    
}


async viewCartPage(){
  await this.cartLink.click()  
}

 async isItemsAdded():Promise<Locator>{
    
    return this.cartItems
 }


async DeleteItem(Name:string){

const deleteBtn = this.product.filter({hasText: `${Name}`})
await deleteBtn.locator('.cart_quantity_delete').click(); 
}

}