import { useState, useCallback, useEffect } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';

import { DashboardContent } from '../../../layouts/dashboard';
import { Scrollbar } from '../../../components/scrollbar';

import { TableNoData } from '../table-no-data';
import { UserTableRow } from '../user-table-row';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows, applyFilter, getComparator } from '../utils';
import CreateUserForm from '../create-user-form';
import UpdateUserForm from '../update-user-form';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { cuDanApi } from '../../../apis/cuDan.api';
import { Pagination } from '@mui/material';

export function CuDanView({
  data,
  reload,
  total,
}: {
  data: responseCuDan[];
  reload: () => void;
  total: number;
}) {
  const [openCreate, setOpenCreate] = useState(false);
  const [newData, setNewData] = useState<responseCuDan[]>([]);
  const table = useTable();
  const [filterName, setFilterName] = useState('');
  const [openEdit, setOpenEdit] = useState({ open: false, item: cuDanModel.init, loading: false });
  const [totalCuDan, setTotalCuDan] = useState(total);
  const [searchValue, setSearchValue] = useState({ search: '', page: 1, size: 10 });
  const searchDebounce = useDebounce(searchValue.search, 500);

  useEffect(() => {
    if (searchValue.search != '') {
      cuDanApi.search(searchValue.size, searchValue.page + 1, searchValue.search).then((res) => {
        if (res.success) {
          setNewData(res.data);
          setTotalCuDan(res.total);
          setSearchValue({...searchValue, page: 0})
        } else {
          setNewData([]);
        }
      });
    } else {
      setNewData(data);
      setSearchValue({ search: '', page: 1, size: 10 });
      setTotalCuDan(total);
    }
  }, [searchDebounce]);

  useEffect(() => {
      cuDanApi.search(searchValue.size, searchValue.page + 1, searchValue.search).then((res) => {
        if (res.success) {
          setNewData(res.data);
          setTotalCuDan(res.total);
        } else {
          setNewData([]);
        }
      });
  }, [searchValue.page]);

  const dataFiltered: responseCuDan[] = applyFilter({
    inputData: data,
    comparator: getComparator(table.order, table.orderBy),
    filterName,
  });

  const handleOpenEdit = (open: boolean, item: any) => {
    setOpenEdit({ ...openEdit, open, item });
  };

  const notFound = !newData.length;

  useEffect(() => {
    setNewData(data);
  }, [data]);

  return (
    <DashboardContent>
      <CreateUserForm open={openCreate} handleClose={() => setOpenCreate(false)} reload={reload} />
      <Card>
        <UserTableToolbar
          numSelected={table.selected.length}
          OpenForm={() => setOpenCreate(true)}
          searchValue={searchValue.search}
          handleSearch={(value: string) => setSearchValue({ ...searchValue, search: value })}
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
                onSelectAllRows={(checked) => {
                  table.onSelectAllRows(
                    checked,
                    data.map((user) => user.ma_cu_dan.toString())
                  );
                }}
                headLabel={[
                  { id: '' },
                  { id: 'ten', label: 'Họ và tên' },
                  { id: 'cccd', label: 'CCCD/CMND' },
                  { id: 'gioiTinh', label: 'Giới tính' },
                  { id: 'tuoi', label: 'Tuổi' },
                  { id: 'tinhTrang', label: 'Tình trạng ở' },
                  { id: '' },
                ]}
              />
              <TableBody>
                {newData
                  .slice(
                    table.page * table.rowsPerPage,
                    table.page * table.rowsPerPage + table.rowsPerPage
                  )
                  .map((row, i) => (
                    <UserTableRow
                      key={i}
                      row={row}
                      selected={table.selected.includes(row.ma_cu_dan.toString())}
                      onSelectRow={() => table.onSelectRow(row.ma_cu_dan.toString())}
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

        {/* <TablePagination
          component="div"
          page={searchValue.page}
          count={totalCuDan}
          rowsPerPage={5}
          onPageChange={(event: unknown, newPage: number) =>
            setSearchValue({ ...searchValue, page: newPage })
          }
          // rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            setSearchValue({ ...searchValue, page: parseInt(event.target.value, 10) });
            // onResetPage();
          }}
        /> */}

       <Pagination count={Number((totalCuDan/10).toFixed(0))} page={searchValue.page} onChange={(event: React.ChangeEvent<unknown>, value: number) => {
            setSearchValue({ ...searchValue, page: value });
          }} />
      </Card>
      <UpdateUserForm
        item={openEdit.item}
        loading={openEdit.loading}
        open={openEdit.open}
        editForm={handleOpenEdit}
      />
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('name');
  const [rowsPerPage, setRowsPerPage] = useState(10);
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
