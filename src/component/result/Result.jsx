import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const students = [
  { id: 1, name: "Rahim", physics: 85, math: 92 },
  { id: 2, name: "Karim", physics: 78, math: 88 },
  { id: 3, name: "Sakib", physics: 90, math: 95 },
  { id: 4, name: "Nadim", physics: 72, math: 80 },
  { id: 5, name: "Jannat", physics: 89, math: 91 },
  { id: 6, name: "Ayesha", physics: 94, math: 97 },
  { id: 7, name: "Tanvir", physics: 68, math: 75 },
  { id: 8, name: "Mim", physics: 82, math: 86 },
  { id: 9, name: "Rafi", physics: 76, math: 84 },
  { id: 10, name: "Nusrat", physics: 91, math: 93 },
];

const Result = () => {
  return (
    <div className="flex justify-center p-8">
      <LineChart width={500} height={400} data={students}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="math" stroke="#8884d8" />
        <Line type="monotone" dataKey="physics" stroke="#82ca9d" />
      </LineChart>
    </div>
  );
};

export default Result;
