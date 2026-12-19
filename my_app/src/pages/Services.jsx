import React from "react";
import ServicesCard from "../components/Card.jsx";

export default function Services(){
    return(
        <section className="h-screen m-5 p-5 ">
            <h1 className="text-b text-2xl text-center">Welcome to the services section </h1>
            <ServicesCard title ="Software dev"> 
                <p>
                    <ul>
                       <li> Web development </li>
                       <li> Mobile Apps</li>
                      <li> Complex systems</li>
                    </ul>    
                </p>
            </ServicesCard>
            <ServicesCard title="Graphic design">
                <p>We offer graphic desiign for commercial, advertisement and events design</p>
            </ServicesCard>
              <ServicesCard title="Cyber Security">
                <ol>
                    <li>Ethical hacking</li>
                    <li>Data recovery</li>
                    <li>security analysis</li>
                    <li>Firewall installation</li>
                </ol>
              </ServicesCard>

        </section>
    );
}