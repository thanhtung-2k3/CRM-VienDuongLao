

import { useState, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';


import { DashboardContent } from '../../../layouts/dashboard'; 
 
import { Scrollbar } from '../../../components/scrollbar';

import { TableNoData } from '../table-no-data';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows, applyFilter, getComparator } from '../utils';
import UpdateUserForm from '../update-user-form';
import CreateForm from '../stepCreate/createForm';
import { NguoiThanTableRow } from '../user-table-row';
import type { responseNguoiThan } from '../../../models/nguoithan.model';


export function NguoiThanView({data, reload}:{ data : responseNguoiThan[], reload: () => void }) {
  const [openCreate, setOpenCreate] = useState(false);
  const table = useTable();
  const [filterName, setFilterName] = useState('');
  const [openEdit, setOpenEdit] = useState({open:false, item: {}, loading: false})

  

  const dataFiltered: responseNguoiThan[] = applyFilter({
    inputData: data,
    comparator: getComparator(table.order, table.orderBy),
    filterName,
  });

    const handleOpenEdit = (open:boolean, item: any) =>{
      setOpenEdit({...openEdit,open,item})
    }

  const notFound = !dataFiltered.length && !!filterName;
  

  return (
    <DashboardContent>
        <CreateForm open={openCreate} handleClose={()=>setOpenCreate(false)} reload={reload} />
      <Card>
        <UserTableToolbar
        setOpenCreate={()=>{setOpenCreate(true)}}
          numSelected={table.selected.length}
          filterName={filterName}
          onFilterName={(event: React.ChangeEvent<HTMLInputElement>) => {
            setFilterName(event.target.value);
            table.onResetPage();
          }}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <UserTableHead
                order={table.order}
                orderBy={table.orderBy}
                rowCount={data.length}
                numSelected={table.selected.length}
                onSort={table.onSort}
                onSelectAllRows={(checked) =>{
                  // table.onSelectAllRows(
                  //   checked,
                  //   data.map((user) => user.id)
                  // )
                }}
                headLabel={[
                  { id: 'ho_va_ten', label: 'Họ tên' },
                  { id: 'cccd', label: 'CCCD/CMNN' },
                  { id: 'quan_he', label: 'Quan hệ' },
                  { id: 'email', label: 'Email' },
                  { id: 'sdt', label: 'Số điện thoại' },
                  { id: '' },
                ]}
              />
              <TableBody>
                {data
                  .slice(
                    table.page * table.rowsPerPage,
                    table.page * table.rowsPerPage + table.rowsPerPage
                  )
                  .map((row) => (
                    <NguoiThanTableRow
                      key={row.ma_nguoi_than}
                      row={row}
                      selected={table.selected.includes(row.ma_nguoi_than)}
                      onSelectRow={() => table.onSelectRow(row.ma_nguoi_than)}
                      editForm={handleOpenEdit}
                      reload={reload}
                    />
                  ))}
                <TableEmptyRows
                  height={68}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, data.length)}
                />

                {notFound && <TableNoData searchQuery={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={table.page}
          count={data.length}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Card>
      <UpdateUserForm item={openEdit.item} loading={openEdit.loading} open={openEdit.open} editForm={handleOpenEdit}/>  
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('name');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const onSort = useCallback(
    (id: string) => {
      const isAsc = orderBy === id && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    },
    [order, orderBy]
  );

  const onSelectAllRows = useCallback((checked: boolean, newSelecteds: string[]) => {
    if (checked) {
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  }, []);

  const onSelectRow = useCallback(
    (inputValue: string) => {
      const newSelected = selected.includes(inputValue)
        ? selected.filter((value) => value !== inputValue)
        : [...selected, inputValue];

      setSelected(newSelected);
    },
    [selected]
  );

  const onResetPage = useCallback(() => {
    setPage(0);
  }, []);

  const onChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const onChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      onResetPage();
    },
    [onResetPage]
  );

  return {
    page,
    order,
    onSort,
    orderBy,
    selected,
    rowsPerPage,
    onSelectRow,
    onResetPage,
    onChangePage,
    onSelectAllRows,
    onChangeRowsPerPage,
  };
}
