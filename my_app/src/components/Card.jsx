const ServicesCard =({title, children}) =>{
    return(
        <div className="border p-3 rounded-xl text-center" m-5 >
            <h2 className="text-b font-black text-2xl ">{title}</h2>
            {children}
            
        </div>
    )
}

export default ServicesCard;