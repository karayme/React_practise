const Products = ({id, productName, price, stock}) =>{
    return(
        <div className="border rounded-lg p-5 shadow-xl">
            <h1>{productName}</h1>
            <h3>{price}</h3>
            <p>{stock < 0 ? "out of stock" : "Available"}</p>
        </div>
    )
}
export default Products