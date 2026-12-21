import React from "react";
import ServicesCard from "../components/Card.jsx";
const ServicesItems = [
    {
        id: 1,
        title: "software dev",
        description: ["Web development,", "Mobile APP development,", "Complex systems"]
    },
      {
        id: 2,
        title: "Graphic design",
        description: "We offer graphic design for commercial, advertisement and events design"
    },
       {
        id: 3,
        title: "Cyber security",
        description: ["Ethical hacking,", "Data recovery,", "security analysis,", "Firewall installation"]
    }
]


export default function Services(){
    let companyName = "RaysTech company";
    if(!companyName) return <p>"There is no companyName provided!"</p>
    return(
        <section className="h-screen m-5 p-5 ">
            <h1 className="text-b text-2xl text-center">{companyName} services  </h1>
           <div className="flex justify-around m-5">
                {
                    ServicesItems.map(service => 
                        <ServicesCard title={service.title} description= {service.description} key={service.id}/>
                    )
                }
            </div>

        </section>
    );
}