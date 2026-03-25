import React from "react";
import { Bar, Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
 Tooltip, 
 Legend
} from "chart.js";
import { ArcElement } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.register(BarElement, CategoryScale, LinearScale);



function PieChart({data}) {
  return (
    <div>
      
      <div className="">
        {data ? (
          <div className="lg:w-[300px] lg:h-[300px]">
            <Pie
              data={{
                labels: ["Input GST", "Output GST"],
                datasets: [
                  {
                    data: [data.input_tax, data.output_tax],
                    backgroundColor: [
                      "#FF6384",
                      "#36A2EB",
                      "#FFCE56",
                      "#4BC0C0",
                      "#9966FF",
                      "#FF9F40",
                      "#E7E9ED",
                      "#8BC34A",
                      "#00ACC1",
                    ],
                  },
                ],
              }}
            />
          </div>
        ) : (
          <div className="lg:w-[300px] lg:h-[300px]">
            <Pie
              data={{
                labels: ["Input GST", "Output GST"],
                datasets: [
                  {
                    data: [700, 300],
                    backgroundColor: ["#FF6384", "#36A2EB"],
                  },
                ],
              }}
              options={{
                plugins: {
                  legend: {
                    display: true,
                    position: "bottom",
                  },
                },
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default PieChart;
