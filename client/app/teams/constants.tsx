import {
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
} from "@mui/x-data-grid";

export const customToolbar = () => (
  <GridToolbarContainer className="toolbar flex gap-2">
    <GridToolbarFilterButton></GridToolbarFilterButton>
    <GridToolbarExport></GridToolbarExport>
  </GridToolbarContainer>
);

export const columns: GridColDef[] = [
  { field: "id", headerName: "Team ID", width: 75 },
  { field: "teamName", headerName: "Team Name", width: 250 },
  { field: "teammembers", headerName: "Team members", width: 250 },
  {
    field: "projectManagerUsername",
    headerName: "Project manager",
    width: 200,
  },
  { field: "tasks", headerName: "Tasks", width: 300 },
];
