import React from "react";
import { NavLink } from "react-router";

export default function Header(){
    return(
        <div className="m-5 p-5 border-b-2 flex justify-between">
            <h1 className="text-center text-2xl">RaysTech Company</h1>
            <ul className="flex">
                <NavLink to ="/" className="m-4">Home</NavLink>
                <NavLink to="About" className="m-4">About </NavLink>
                <NavLink to="Services" className="m-4">Services</NavLink>
                <NavLink to="Products" className="m-4">Products</NavLink>
                <NavLink to="Contact" className="m-4">Contact</NavLink>
            </ul>
        </div>
    )
}