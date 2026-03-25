import React from 'react'
import { Bar} from "react-chartjs-2";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);




function BarChart({data}) {
  return (
    <div>
      {data ? (
              <div className=" w-[80dvw] lg:w-[50dvw] h-[60dvh] mt-[20px]">
                {/* Chart */}
                <div style={{ marginTop: "40px" }}>
                  <Bar className='h-[40dvh] lg:h-[50dvh]'
                  
                    data={{
                      labels: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ],
                      datasets: [
                        {
                          label: "Monthly Sales",
                          data: data.monthly_sales,
                          backgroundColor: "rgba(54, 162, 235, 0.6)", // 👈 bar color
                          borderColor: "rgba(54, 162, 235, 1)", // 👈 border color
                          borderWidth: 1,
                        },
                      ],
                    }}
                    options={{ maintainAspectRatio: false }}

                  />
                </div>
              </div>
            ) : (
              <div className="w-[90dvw] lg:w-[50dvw] h-[40dvh] lg:h-[60dvh] mt-[20px]">
                {/* Chart */}
                <div style={{ marginTop: "40px" }}>
                  <Bar
                  className='h-[40dvh] lg:h-[50dvh]'
                  options={{ maintainAspectRatio: false }}
                    data={{
                      labels: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ],
                      datasets: [
                        {
                          label: "Monthly Sales",
                        },
                      ],
                    }}
                  />
                </div>
              </div>
            )}
      
    </div>
  )
}

export default BarChart
