import { Page,Locator } from "@playwright/test"

export default class ProductsPage{
  readonly page: Page
  readonly CntnBttn: Locator
  readonly products: Locator
  readonly heading: Locator

  


    constructor(page:Page){
   this.page= page
   this.heading = this.page.getByText('Logged in as vidya')
   this.CntnBttn = this.page.getByRole('button', { name: 'Continue Shopping' })
   this.products = this.page.locator('.productinfo')
 
  
 
}
async isUserValid():Promise<Locator>{

return this.heading

}
 async addItemToCart(Name:string)
{
  
const product = this.products.filter({hasText: `${Name}`})
await product.hover()
await product.getByText('Add to cart').click()
//await product.locator('a:has-text("Add to cart")').click();
await this.CntnBttn.click()
await this.page.waitForTimeout(3000)

}

}