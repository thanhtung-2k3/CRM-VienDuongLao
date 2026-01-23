import { useState, useCallback, useEffect, useMemo } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import { DashboardContent } from '../../../layouts/dashboard';
import { Scrollbar } from '../../../components/scrollbar';

import { UserTableRow } from '../user-table-row';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows} from '../utils';
import CreateUserForm from '../create-user-form';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { cuDanApi } from '../../../apis/cuDan.api';
import { Box, Pagination } from '@mui/material';
import { TableLoading, TableNoData } from '../../table-no-data';

export function CuDanView({
  data,
  reload, 
  total,
  loadTable
}: {
  data: responseCuDan[];
  reload: () => void;
  total: number;
  loadTable?: boolean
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
    if (searchDebounce.trim() !== '') {
      cuDanApi.search(searchValue.size, searchValue.page, searchDebounce).then((res) => {
        if (res.success) {
          setNewData(res.data);
          setTotalCuDan(res.total);
          setSearchValue((prev) => ({ ...prev, page: 0 }));
        } else {
          setNewData([]);
        }
      });
    } else {
      setNewData(data);
      if (searchValue.page !== 1) {
        setSearchValue((prev) => ({ ...prev, search: '', page: 1, size: 10 }));
      }
      setTotalCuDan(total);
    }
  }, [searchDebounce, searchValue.page, searchValue.size, total]);


  const handleOpenEdit = useCallback((open: boolean, item: any) => {
    setOpenEdit((prev) => ({ ...prev, open, item }));
  }, []);

  const handleOpenCreate = useCallback(() => setOpenCreate(true), []);
  const handleCloseCreate = useCallback(() => setOpenCreate(false), []);

  const notFound = newData.length === 0;
  const headLabel = useMemo(
    () => [
      { id: 'ten', label: 'Cư dân' },
      { id: 'cccd', label: 'CCCD/CMND' },
      { id: 'tinhTrang', label: 'Tình trạng ở' },
      { id: 'ngayTao', label: 'Ngày tạo' },

      { id: '' },
    ],
    []
  );

  const allIds = useMemo(() => data.map((user) => user.ma_cu_dan.toString()), [data]);

  const paginated = useMemo(
    () =>
      newData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [newData, table.page, table.rowsPerPage]
  );

  const handleSelectAllRows = useCallback(
    (checked: boolean) => {
      table.onSelectAllRows(checked, allIds);
    },
    [table, allIds]
  );

  const handleSearchValue = useCallback((value: string) => setSearchValue((prev) => ({ ...prev, search: value })), []);

  const handleFilterName = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setFilterName(event.target.value);
    table.onResetPage();
  }, [table]);

  const handlePageChange = useCallback((event: React.ChangeEvent<unknown>, value: number) => {
    setSearchValue((prev) => ({ ...prev, page: value }));
  }, []);

  useEffect(() => {
    setNewData(data);
  }, [data]);

  return (
    <DashboardContent>
      <CreateUserForm open={openCreate} handleClose={handleCloseCreate} reload={reload} />
      <Card>
        <UserTableToolbar
          numSelected={table.selected.length}
          OpenForm={handleOpenCreate}
          searchValue={searchValue.search}
          handleSearch={handleSearchValue}
          filterName={filterName}
          onFilterName={handleFilterName}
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
                onSelectAllRows={(checked) => handleSelectAllRows(checked)}
                headLabel={headLabel}
              />
              <TableBody>
                {paginated.map((row) => (
                  <UserTableRow
                    key={row.id}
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
                {loadTable ? <TableLoading loading={loadTable}/> :notFound && <TableNoData searchQuery={filterName} />}
                
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <Box display="flex" justifyContent="right">
          <Pagination
            style={{ padding: '5px' }}
            count={Math.ceil(totalCuDan / table.rowsPerPage)}
            page={searchValue.page}
            onChange={handlePageChange}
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
