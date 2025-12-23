import { useState, useCallback, useEffect } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import { DashboardContent } from '../../../layouts/dashboard';
import { Scrollbar } from '../../../components/scrollbar';

import { TableNoData } from '../table-no-data';
import { TaiKhoanTableRow } from '../user-table-row';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows} from '../utils';
import CreateTaiKhoanForm from '../create-user-form';
import UpdateUserForm from '../update-user-form';
import { cuDanModel} from '../../../models/cudan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { Box, Pagination } from '@mui/material';
import { createTaiKhoan, taiKhoanModel, type responseTaiKhoan } from '../../../models/taiKhoan.model';
import DetailFormTaiKhoan from '../../../components/customs/form/detailFormTaiKoan';

export function TaiKhoanView({
  data,
  reload,
  total,
}: {
  data: responseTaiKhoan[];
  reload: () => void;
  total: number;
}) {
  const [openCreate, setOpenCreate] = useState(false);
  const [newData, setNewData] = useState<responseTaiKhoan[]>([]);
  const table = useTable();
  const [filterName, setFilterName] = useState('');
  const [openEdit, setOpenEdit] = useState({ open: false, item: taiKhoanModel.init, loading: false });
  const [totalTaiKhoan, setTotalTaiKhoan] = useState(total);
  const [searchValue, setSearchValue] = useState({ search: '', page: 1, size: 10 });
  const searchDebounce = useDebounce(searchValue.search, 500);

  useEffect(() => {
    // if (searchValue.search != '') {
    //   cuDanApi.search(searchValue.size, searchValue.page, searchValue.search).then((res) => {
    //     if (res.success) {
    //       setNewData(res.data);
    //       setTotalCuDan(res.total);
    //       setSearchValue({ ...searchValue, page: 0 });
    //     } else {
    //       setNewData([]);
    //     }
    //   });
    // } else {
    //   setNewData(data);
    //   setSearchValue({ search: '', page: 1, size: 10 });
    //   setTotalCuDan(total);
    // }
  }, [searchDebounce]);

  useEffect(() => {
    // cuDanApi.search(searchValue.size, searchValue.page, searchValue.search).then((res) => {
    //   if (res.success) {
    //     setNewData(res.data);
    //     setTotalCuDan(res.total);
    //   } else {
    //     setNewData([]);
    //   }
    // });
  }, [searchValue.page]);

  const handleOpenEdit = (open: boolean, item: any) => {
    setOpenEdit({ ...openEdit, open, item });
  };

  const notFound = !newData.length;

  useEffect(() => {
    setNewData(data);
  }, [data]);

  return (
    <DashboardContent>
      <CreateTaiKhoanForm open={openCreate} handleClose={() => setOpenCreate(false)} reload={reload} />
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
                    data.map((user) => user.id.toString())
                  );
                }}
                headLabel={[
                  { id: 'username', label: 'Tên người dùng' },
                  { id: 'email', label: 'Email' },
                  { id: 'role', label: 'Vai trò' },
                  { id: 'status', label: 'Trạng thái' },
                  { id: 'lastLogin', label: 'Đăng nhập lần cuối' },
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
                    <TaiKhoanTableRow
                      key={i}
                      row={row}
                      selected={table.selected.includes(row.id.toString())}
                      onSelectRow={() => table.onSelectRow(row.id.toString())}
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

        <Box display="flex" justifyContent="right">
          <Pagination
            style={{ padding: '5px' }}
            count={Math.ceil(totalTaiKhoan / 10)}
            page={searchValue.page}
            onChange={(event: React.ChangeEvent<unknown>, value: number) => {
              setSearchValue({ ...searchValue, page: value });
            }}
          />
        </Box>
      </Card>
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
