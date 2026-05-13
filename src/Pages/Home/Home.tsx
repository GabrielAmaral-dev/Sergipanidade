import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../../components/NavBar/NavBar.tsx";

function Home(){
    const navigate = useNavigate();

    return(
        
        <section className="hero">
            <h1>Descubra Sergipe</h1>
        </section>
    )
}

export default Home;