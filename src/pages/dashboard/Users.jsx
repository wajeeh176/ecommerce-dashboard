import { useDispatch, useSelector } from "react-redux";
import { Chip, IconButton, Stack, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";

import ResponsiveTable from "../../components/dashboard/ResponsiveTable";
import { deleteUser } from "../../features/users/userSlice";
import { capitalize } from "../../utils/formatters";

export default function Users() {
  const users = useSelector((state) => state.users.list);
  const dispatch = useDispatch();


  const columns = [
    {
      label: "ID",
      field: "id",
      minWidth: 80,
      noWrap: true,
    },
    {
      label: "Name",
      field: "name",
      minWidth: 180,
      render: (user) => <strong>{user.name}</strong>,
    },
    {
      label: "Email",
      field: "email",
      minWidth: 260,
      muted: true,
      noWrap: true,
    },
    {
      label: "Role",
      field: "role",
      minWidth: 130,
      render: (user) => (
        <Chip
          label={capitalize(user.role)}
          size="small"
          color={user.role === "admin" ? "primary" : "default"}
          variant={user.role === "admin" ? "filled" : "outlined"}
        />
      ),
    },
  ];

  return (
    <ResponsiveTable
      title="Users"
      subtitle="Manage access and permissions across the store team."
      rows={users}
      columns={columns}
      emptyTitle="No users found"
      emptyDescription="Add a user to populate the directory."
    />
  );
}