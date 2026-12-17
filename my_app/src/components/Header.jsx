import React from "react";

export default function Header(){
    return(
        <div className="m-5 p-5 border-b-2 flex justify-between">
            <h1 className="text-center text-2xl">RaysTech Companies</h1>
            <ul className="flex">
                <li className="m-4">Home</li>
                <li className="m-4">About </li>
                <li className="m-4">Service</li>
                <li className="m-4">Contact</li>
            </ul>
        </div>
    )
}