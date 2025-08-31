import React from "react";

const index = () => {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h3 className="mb-4 text-lg font-semibold">Task Priority Distribution</h3>
      <home.ResponsiveContainer width="100%" height={300}>
        <home.BarChart data={taskDistribution}>
          <home.CartesianGrid
            strokeDasharray="3 3"
            stroke={home.chartColors.barGrid}
          />
          <home.XAxis dataKey="name" stroke={home.chartColors.text} />
          <home.YAxis stroke={home.chartColors.text} />
          <home.Tooltip
            contentStyle={{
              width: "min-content",
              height: "min-content",
            }}
          />
          <home.Legend />
          <home.Bar dataKey="count" fill={home.chartColors.bar} />
        </home.BarChart>
      </home.ResponsiveContainer>
    </div>
  );
};

export default index;
