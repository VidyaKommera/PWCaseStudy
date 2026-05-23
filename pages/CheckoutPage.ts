import { Page,Locator } from "@playwright/test"

export default class CheckOutPage{
  readonly page: Page
  readonly checkOutBtn: Locator
  readonly placeOrderBtn: Locator
  readonly name: Locator
  readonly cardNumber: Locator
  readonly cvv: Locator
  readonly month: Locator
  readonly year: Locator
  readonly confirmBtn: Locator
  readonly successMsg: Locator
     


 constructor(page:Page){
   this.page= page
   this.checkOutBtn = this.page.getByText('Proceed To Checkout')
   this.placeOrderBtn = this.page.getByRole('link', { name: 'Place Order' })
   this.name = this.page.locator('input[name="name_on_card"]')
   this.cardNumber = this.page.locator('input[name="card_number"]')
   this.cvv = this.page.getByRole('textbox', { name: 'ex.' })
   this.month = this.page.getByRole('textbox', { name: 'MM' })
   this.year = this.page.getByRole('textbox', { name: 'YYYY' })
   this.confirmBtn = this.page.getByRole('button', { name: 'Pay and Confirm Order' })
   this.successMsg = this.page.getByText('Congratulations! Your order')

}

    async checkout(){
        await this.checkOutBtn.click()

    }
    async placeOrder(Name:string, CNumber:string, CVV:string, Month:string, Year:string){
        await this.placeOrderBtn.click()
        await this.name.fill(Name)
        await this.cardNumber.fill(CNumber)
        await this.cvv.fill(CVV)
        await this.month.fill(Month)
        await this.year.fill(Year)
        await this.confirmBtn.click()

    }
     async isOrderSuccessful():Promise<Locator>{
    
      return this.successMsg
     }

}
