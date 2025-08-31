import {
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
} from "@mui/x-data-grid";
import Image from "next/image";

export const customToolbar = () => (
  <GridToolbarContainer className="toolbar flex gap-2">
    <GridToolbarFilterButton></GridToolbarFilterButton>
    <GridToolbarExport></GridToolbarExport>
  </GridToolbarContainer>
);

export const columns: GridColDef[] = [
  { field: "userId", headerName: "ID", width: 100 },
  { field: "fullname", headerName: "Full name", width: 200 },
  { field: "username", headerName: "Username", width: 200 },
  {
    field: "profilePictureUrl",
    headerName: "Profie picture",
    width: 100,
    renderCell: (params) => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-9 w-9">
          <Image
            src={`/${params.value}`}
            alt={params.row.username}
            width={100}
            height={50}
            className="h-full rounded-full object-cover"
          />
        </div>
      </div>
    ),
  },
];
