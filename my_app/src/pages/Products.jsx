import ProductCard from "../components/productCard"
const ProductsItem = [
    {id:1, productName:"weriless mouse", price: 250, stock: 60},
    {id:2, productName:"Monitor", price: 2500, stock: 59},
    {id:3, productName:"Laptop thinkpad", price: 37500, stock: 34},
    {id:4, productName:"Keyboard", price: 1800, stock: 73},
    {id:5, productName:"mouse pad", price: 200, stock: 49},
    {id:1, productName:"USB-C hub", price: 800, stock: 89},
]

export default function Products (){
    return(
        <section className="h-screen m-5" >
            <h1 className="text-center text-b ">Our Products </h1>
            <div className="flex justify-between m-5">
                {
                    ProductsItem.map(product => 
                        <ProductCard productName={product.productName} price={product.price} stock={product.stock} key={product.id}/>
                    ) 
                }
            </div>
        </section>
    )
}

