"use client";
import "../styles/trafficLight.css"
import Light from "./Light";
import { useState, useEffect } from "react";


export default function TrafficLight() {
    const [lightRed, setLightRed] = useState("#444444");
    const [lightYellow, setLightYellow] = useState("#444444");
    const [lightGreen, setLightGreen] = useState("#444444");
    

    const getData = async () => {
        try {
            // Realiza la consulta a la base de datos Oracle
            const apiUrl = new URL('/api/sgaInfo', window.location.origin);
            const response = await fetch(apiUrl.toString());
            if (!response.ok) {
                console.error('Error fetching sgaInfo:', response.status, response.statusText);
                return null;
            }
            const dato = await response.json();
            return dato;
        } catch (error) {
            console.error('Error fetching sgaInfo:', error);
            return null;
        }
    };


    useEffect(() => {
        // Llama a la función de recuperación de datos
        const intervalId = setInterval(async () => {
            const newData = await getData();
            if (!newData?.data?.length) {
                return;
            }
            const rawValue = newData.data[0];
            const value = Array.isArray(rawValue) ? Number(rawValue[0]) : Number(rawValue);
            if (!Number.isFinite(value)) {
                return;
            }
            console.log("Datos: ", value );
        
            if (value >= 2000) {
                setLightRed("#FF0000");
                setLightYellow("#444444");
                setLightGreen("#444444");
            } else if (value > 1000 && value < 2000) {
                setLightRed("#444444");
                setLightYellow("#FFFF00");
                setLightGreen("#444444");
            } else {
                setLightRed("#444444");
                setLightYellow("#444444");
                setLightGreen("#00FF00");
            }
           
        }, 3000);

        return () => clearInterval(intervalId);

    }, []);

    return (
        <div className="trafficLight">
            <Light color={lightRed}/>
            <Light color={lightYellow}/>
            <Light color={lightGreen}/>
        </div>
    );
}