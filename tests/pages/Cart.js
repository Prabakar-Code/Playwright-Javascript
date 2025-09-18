exports.Cart = class Cart{

    constructor(page){
        this.page = page;
        this.productList="//tbody[@id='tbodyid']/tr/td[2]";
    }

    async checkProductInCart(productName){
      const products = await this.page.$$(this.productList);
      for(const product of products){
         console.log(await product.textContent());
        if(productName == await product.textContent()){
            return true;
            break;
        }
      }

    }
}