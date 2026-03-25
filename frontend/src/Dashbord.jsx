import React, { useState } from "react";
import axios from "axios";
import PieChart from "./PieChart";
import BarChart from "./BarChart";


function Dashboard() {
  const [data, setData] = useState(null);

  const handleUpload = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await axios.post("http://127.0.0.1:5000/upload", formData);
    setData(res.data);
  };


  BackgroundColor: [
  "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0",
  "#9966FF", "#FF9F40", "#E7E9ED", "#8BC34A",
  "#00ACC1", "#F06292", "#BA68C8", "#90A4AE"
]

  return (
    <div  className="main">

        <div className="head flex items-center justify-center h-[50px] w-full bg-blue-500 text-white text-xl font-bold">
            <h1>GST Analytics Dashboard</h1>
        </div>

      
      <div className="flex flex-col md:flex-row items-center justify-around p-3 gap-3">

        {data ? (<div className=" lg:px-10">
            {/* Cards */}
          <div className="flex gap-[20px]">
            <div style={cardStyle} className="lg:w-[200px]">
              <h3>Total Sales</h3>
              <p>₹ {data.total_sales}</p>
            </div>

            <div style={cardStyle}>
              <h3>Total Tax</h3>
              <p>₹ {data.total_tax}</p>
            </div>

            <div style={cardStyle}>
              <h3>Tax Liability</h3>
              <p>₹ {data.tax_liability}</p>
            </div>
          </div>
        </div> ):( <div className="">
            {/* Cards */}
          <div className="flex gap-[20px]">
            <div style={cardStyle}>
              <h3>Total Sales</h3>
              <p>₹ 0.00</p>
            </div>

            <div style={cardStyle}>
              <h3>Total Tax</h3>
              <p>₹ 0.00</p>
            </div>

            <div style={cardStyle}>
              <h3>Tax Liability</h3>
              <p>₹ 0.00</p>
            </div>
          </div>
        </div> )
        }
            
        <input className="bg-gray-300 p-2 cursor-pointer" type="file" onChange={handleUpload} />
      </div>

<div className="chrt flex flex-col lg:flex-row items-center justify-around px-3 py-5">
<BarChart data={data} />
<PieChart data={data} />

</div>


        


        

      

      
      </div>
    
  );
}

const cardStyle = {
  padding: "20px",
  background: "#f5f5f5",
  borderRadius: "10px",
  textAlign: "center"
};

export default Dashboard;