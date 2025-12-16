import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';


type Props = {
    pageCurrent: number;
    rowsPerPageCurrent: number;
    count: number;
    onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void;
    onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function TablePaginationDemo({pageCurrent = 1, rowsPerPageCurrent = 5, count, onPageChange, onRowsPerPageChange}: Props) {
  const [page, setPage] = React.useState(pageCurrent);
  const [rowsPerPage, setRowsPerPage] = React.useState(rowsPerPageCurrent);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null, 
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TablePagination
      component="div"
      count={count}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
}
