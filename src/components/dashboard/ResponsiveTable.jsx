import { useMemo, useState } from "react";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useMediaQuery, useTheme } from "@mui/material";
import {
  Box,
  CircularProgress,
  InputAdornment,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

export default function ResponsiveTable({
  title,
  subtitle,
  rows,
  columns,
  searchPlaceholder = "Search records",
  loading = false,
  emptyTitle = "No records found",
  emptyDescription = "Try a different search term or add a new item.",
  rowsPerPageOptions = [5, 10, 25],
  showSearch = false,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0] ?? 5);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredRows = useMemo(() => {
    if (!normalizedQuery) {
      return rows;
    }

    return rows.filter((row) =>
      buildSearchText(row, columns).includes(normalizedQuery)
    );
  }, [columns, normalizedQuery, rows]);

  const paginatedRows = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredRows.slice(start, start + rowsPerPage);
  }, [filteredRows, page, rowsPerPage]);

  const totalColumns = columns.length;
  const minTableWidth = isMobile ? "100%" : Math.max(
    600,
    columns.reduce((total, column) => total + (column.minWidth ?? 140), 0)
  );

  return (
    <Paper
      sx={{
        width: "100%",
        maxWidth: 1440,
        mx: "auto",
        overflow: "hidden",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      <Stack
        spacing={2}
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 2.5 },
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>

          {showSearch && (
            <TextField
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(0);
              }}
              size="small"
              placeholder={searchPlaceholder}
              sx={{
                width: { xs: "100%", sm: 320, md: 360 },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          )}
        </Stack>
      </Stack>

      <TableContainer sx={{ overflowX: "auto", WebkitOverflowScrolling: "touch", width: "100%" }}>
        <Table stickyHeader sx={{ minWidth: minTableWidth, width: "100%" }}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.field ?? column.label}
                  align={column.align ?? "left"}
                  sx={{
                    minWidth: column.minWidth,
                    whiteSpace: "nowrap",
                    fontSize: 12,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "text.secondary",
                    bgcolor: "background.paper",
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              Array.from({ length: rowsPerPage }).map((_, index) => (
                <TableRow key={`skeleton-${index}`}>
                  {columns.map((column) => (
                    <TableCell key={column.field ?? column.label}>
                      <Skeleton variant="rounded" width="100%" height={24} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : paginatedRows.length > 0 ? (
              paginatedRows.map((row) => (
                <TableRow
                  key={row.id ?? JSON.stringify(row)}
                  hover
                  sx={{
                    transition: "background-color 140ms ease",
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  {columns.map((column) => {
                    const cellValue = column.render
                      ? column.render(row)
                      : row[column.field];

                    return (
                      <TableCell
                        key={column.field ?? column.label}
                        align={column.align ?? "left"}
                        sx={{
                          minWidth: column.minWidth,
                          py: 2,
                          color: column.muted ? "text.secondary" : "text.primary",
                          whiteSpace: column.noWrap ? "nowrap" : "normal",
                          ...(column.sx ?? {}),
                        }}
                      >
                        {cellValue}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={totalColumns} sx={{ py: 8 }}>
                  <Stack spacing={1.5} alignItems="center" justifyContent="center" sx={{ textAlign: "center" }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 4,
                        display: "grid",
                        placeItems: "center",
                        color: "text.secondary",
                        bgcolor: "grey.100",
                      }}
                    >
                      {loading ? <CircularProgress size={24} /> : null}
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {emptyTitle}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {emptyDescription}
                    </Typography>
                  </Stack>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredRows.length}
        page={page}
        onPageChange={(_, nextPage) => setPage(nextPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number(event.target.value));
          setPage(0);
        }}
        rowsPerPageOptions={rowsPerPageOptions}
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          "& .MuiTablePagination-toolbar": {
            minHeight: 64,
            px: { xs: 1, sm: 2 },
          },
        }}
      />
    </Paper>
  );
}
