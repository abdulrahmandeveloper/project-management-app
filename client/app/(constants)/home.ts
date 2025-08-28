import { GridColDef } from "@mui/x-data-grid";

export const column: GridColDef[] = [
  { field: "title", headerName: "Title", width: 200 },
  { field: "status", headerName: "Status", width: 200 },
  { field: "priority", headerName: "Priority", width: 200 },
  { field: "dueDate", headerName: "Due Date", width: 200 },
];

export const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export const chartColors = {
  bar: "#8884d8",
  barGrid: "#E0E0E0",
  pieFill: "#82ca9d",
  text: "#000000",
};
