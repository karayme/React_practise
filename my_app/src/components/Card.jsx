const ServicesCard =({title, description, companyName}) =>{
    return(
        <div className="border p-3 rounded-xl text-center w-80 shadow-xl" >
            <h2 className="text-b font-black text-2xl ">{title}</h2>
            <p className="p-3 text-center">{description}</p>
            
        </div>
    )
}

export default ServicesCard;