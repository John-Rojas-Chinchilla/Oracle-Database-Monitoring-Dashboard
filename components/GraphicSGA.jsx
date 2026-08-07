"use client"
import React from 'react';
import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement
);

export function GraphicSGA() {
    const [points, setPoints] = useState([1555, 1600, 1000]);
    const [labels, setLabels] = useState(['t-2', 't-1', 'now']);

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

            // Devuelve el valor en vivo
            return dato;
        } catch (error) {
            console.error('Error fetching sgaInfo:', error);
            return null;
        }
    };


    useEffect(() => {
        const updateData = async () => {
            const newData = await getData();
            if (!newData?.data?.length) {
                return;
            }
            const rawValue = newData.data[0];
            const sgaValue = Array.isArray(rawValue) ? Number(rawValue[0]) : Number(rawValue);
            if (!Number.isFinite(sgaValue)) {
                return;
            }
            console.log('SGA value:', sgaValue);
            const newLabel = new Date().toLocaleTimeString();

            setPoints((prevPoints) => {
                let updatedPoints = [...prevPoints, sgaValue];
                if (updatedPoints.length > 10) {
                    updatedPoints = updatedPoints.slice(1);
                }
                return updatedPoints;
            });
            setLabels((prevLabels) => {
                let updatedLabels = [...prevLabels, newLabel];
                if (updatedLabels.length > 10) {
                    updatedLabels = updatedLabels.slice(1);
                }
                return updatedLabels;
            });
        };

        updateData();
        const intervalId = setInterval(updateData, 3000);

        return () => clearInterval(intervalId);

    }, []);

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Chart.js Line Chart',
            },
        },
    };

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Mi gráfico de línea',
                data: points, // Aquí debes proporcionar tus datos reales
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
            },
        ],
    };


    return (
        <Line 
            options={options}
            data={data}
            style={{ maxWidth: '30vw', maxHeight: '30vh' }} // Ajusta el ancho y alto máximo según tus preferencias
        />
    );
}

export default GraphicSGA;