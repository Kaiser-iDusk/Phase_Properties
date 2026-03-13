import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid
} from "recharts"

export default function PlotGraph({data}){

  return(

    <div className="glass">

      <LineChart width={700} height={400} data={data}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis dataKey="x"/>
        <YAxis/>
        <Tooltip/>
        <Line type="monotone" dataKey="y" stroke="#00e5ff"/>
      </LineChart>

    </div>
  )
}