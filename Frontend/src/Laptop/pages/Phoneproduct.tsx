import React from "react";
import HookahGrid from "../components/HookahGrid";
import FleverGrid from "../components/FleverGrid";
import AccessoriesGrid from "../components/AccessoriesGrid";
import PhoneHero from "../components/PhoneHero";
import ColeGrid from "../components/ColeGrid";

function Phoneproduct () {
    return (
        <div>
         <PhoneHero/>   
        <HookahGrid/>
        <FleverGrid/>
        <AccessoriesGrid/>
        <ColeGrid/>
        </div>
    );
}

export default Phoneproduct;