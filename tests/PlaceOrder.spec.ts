import { test, expect } from '@playwright/test';
import {products} from '../testdata/data.json'
import ProductsPage from '../pages/ProductsPage';
import CartPage from '../pages/CartPage';
import CheckOutPage from '../pages/CheckoutPage';

test.describe('Place Order...',()=>{
let productPage:ProductsPage
let cartPage: CartPage 
let checkOutPage:CheckOutPage

test.beforeEach('Login into App', async({page})=> {
   productPage = new ProductsPage(page)
   cartPage = new CartPage(page)
   checkOutPage = new CheckOutPage(page)

  await page.goto('https://automationexercise.com/');
  expect(await productPage.isUserValid()).toBeVisible()
})

products.forEach((product ,index) => {
test(`Add ${product.name} to cart`,async({page})=>{
  
  await productPage.addItemToCart(product.name)
   

   })
})

test('View and delete an item from the cart',async({page})=>{
await cartPage.viewCartPage()
await cartPage.DeleteItem(products[0].name)
await page.waitForTimeout(2000)
const itemsCount = await (await cartPage.isItemsAdded()).count()
expect(itemsCount).toBe(2)

})

test('Checkout and confirm Order',async({page})=>{
await cartPage.viewCartPage()
await checkOutPage.checkout()
await checkOutPage.placeOrder('Vidya','564783','345','04','2027')
expect(await checkOutPage.isOrderSuccessful()).toBeVisible()

})

})