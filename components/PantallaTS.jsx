"use client";
const { default: BarChart } = require("./BarChart");
import { useState, useEffect } from 'react';

const PantallaTS = () => {
    const [labels, setLabels] = useState([]);
    const [totalCapacity, setTotalCapacity] = useState([]);
    const [currentCapacity, setcurrentCapacity] = useState([]);
 

    useEffect(() => {
        charge();
        const intervalId = setInterval(charge, 3000);
        return () => clearInterval(intervalId);
    }, []);

    const charge = async () => {
        try {
            const apiUrl = new URL('/api/tablespaceCapacity', window.location.origin);
            const response = await fetch(apiUrl.toString());
            if (!response.ok) {
                console.error('Error al obtener la capacidad de los tablespaces', response.status, response.statusText);
                return;
            }
            const data = await response.json();
            const labels = data.tablespaces.map(e => e.tablespaceName);
            const totalCapacity = data.tablespaces.map(e => e.totalCapacityMB);
            const currentCapacity = data.tablespaces.map(e => e.currentCapacityMB);
            setLabels(labels);
            setTotalCapacity(totalCapacity);
            setcurrentCapacity(currentCapacity);
            console.log('TableSpace data:', data.tablespaces);
        } catch (error) {
            console.error("Error al obtener la capacidad de los tablespaces", error);
        }
    };


    return (
        <div className="patallaTS">
            <BarChart 
            labels={labels} 
            datasets={[{
            label: 'Megs usados',
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            data: currentCapacity,
            }, {
            label: 'Megs libres',
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            data: totalCapacity,
            }]} 
            />
        </div>
    );
}

export default PantallaTS;