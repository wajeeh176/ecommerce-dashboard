import { useDispatch, useSelector } from "react-redux";
import { Chip, IconButton, Stack, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";

import ResponsiveTable from "../../components/dashboard/ResponsiveTable";
import { deleteProduct } from "../../features/products/productSlice";
import { capitalize, formatCurrency } from "../../utils/formatters";

export default function Products() {
  const products = useSelector((state) => state.products.list);

  const columns = [
    { label: "ID", field: "id", minWidth: 72, noWrap: true },
    {
      label: "Name",
      field: "name",
      minWidth: 210,
      render: (product) => <strong>{product.name}</strong>,
    },
    { label: "Category", field: "category", minWidth: 180 },
    {
      label: "Price",
      field: "price",
      minWidth: 140,
      render: (product) => formatCurrency(product.price),
    },
    { label: "Stock", field: "stock", minWidth: 120 },
    {
      label: "Status",
      field: "status",
      minWidth: 130,
      render: (product) => (
        <Chip
          label={capitalize(product.status)}
          size="small"
          color={product.status === "active" ? "success" : "default"}
          variant={product.status === "active" ? "filled" : "outlined"}
        />
      ),
    },
  ];

  return (
    <ResponsiveTable
      title="Products"
      subtitle="Keep the catalog polished with consistent status and pricing controls."
      rows={products}
      columns={columns}
      emptyTitle="No products available"
      emptyDescription="Create a product to start filling the catalog."
    />
  );
}