import { useState, useCallback, useEffect, useMemo } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import { DashboardContent } from '../../../layouts/dashboard';

import { Scrollbar } from '../../../components/scrollbar';

import { TableNoData } from '../table-no-data';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows, applyFilter, getComparator } from '../utils';
import CreateForm from '../stepCreate/createForm';
import { NguoiThanTableRow } from '../user-table-row';
import { nguoiThanModel, type responseNguoiThan } from '../../../models/nguoithan.model';
import DetailFormNguoiThan from '../../../components/customs/form/detailFormNguoiThan';
import { useDebounce } from 'minimal-shared/hooks';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { Box, Pagination } from '@mui/material';

export function NguoiThanView({
  data,
  reload,
  total,
}: {
  data: responseNguoiThan[];
  reload: () => void;
  total: number;
}) {
  const [openCreate, setOpenCreate] = useState(false);
  const table = useTable();
  const [filterName, setFilterName] = useState('');
  const [totalNguoiThan, setTotalNguoiThan] = useState(total);
  const [newData, setNewData] = useState<responseNguoiThan[]>([]);
  const [openEdit, setOpenEdit] = useState({
    open: false,
    item: nguoiThanModel.init,
    loading: false,
  });
  const [searchValue, setSearchValue] = useState({ search: '', page: 1, size: 10 });
  const searchDebounce = useDebounce(searchValue.search, 500);

  const dataFiltered: responseNguoiThan[] = applyFilter({
    inputData: data,
    comparator: getComparator(table.order, table.orderBy),
    filterName,
  });

  const headLabel = useMemo(
    () => [
      { id: 'ho_va_ten', label: 'Họ tên' },
      { id: 'cccd', label: 'CCCD/CMNN' },
      { id: 'quan_he', label: 'Quan hệ' },
      { id: 'email', label: 'Email' },
      { id: 'sdt', label: 'Số điện thoại' },
      { id: '' },
    ],
    []
  );

  const allIds = useMemo(() => data.map((d) => d.ma_nguoi_than), [data]);

  const paginated = useMemo(() => {
    const start = table.page * table.rowsPerPage;
    return newData.slice(start, start + table.rowsPerPage);
  }, [newData, table.page, table.rowsPerPage]);

  const handleOpenEdit = useCallback((open: boolean, item: responseNguoiThan) => {
    setOpenEdit((prev) => ({ ...prev, open, item }));
  }, []);

  const notFound = !newData.length;

  useEffect(() => {
    if (searchDebounce != '') {
      nguoiThanApi.search(searchValue.size, searchValue.page, searchDebounce).then((res) => {
        if (res.success) {
          setNewData(res.data);
          setTotalNguoiThan(res.total);
          setSearchValue((prev) => ({ ...prev, page: 1 }));
        } else {
          setNewData([]);
        }
      });
    } else {
      setNewData(data);
      if (searchValue.page !== 1) setSearchValue((prev) => ({ ...prev, search: '', page: 1, size: 10 }));
      setTotalNguoiThan(total);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchDebounce, searchValue.page, data, total]);


  return (
    <DashboardContent>
      <CreateForm open={openCreate} handleClose={() => setOpenCreate(false)} reload={reload} />
      <Card>
        <UserTableToolbar
          searchValue={searchValue.search}
          setOpenCreate={() => setOpenCreate(true)}
          handleSearch={(value: string) => setSearchValue((prev) => ({ ...prev, search: value }))}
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
                onSelectAllRows={(checked) => {
                  // table.onSelectAllRows(checked, allIds)
                }}
                headLabel={headLabel}
              />
              <TableBody>
                {paginated.map((row) => (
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

       <Box display="flex" justifyContent="right">
            <Pagination
              style={{ padding: '5px' }}
              count={Math.ceil(totalNguoiThan / 10)}
              page={searchValue.page}
              onChange={(event: React.ChangeEvent<unknown>, value: number) => {
                setSearchValue((prev) => ({ ...prev, page: value }));
              }}
            />
        </Box>
      </Card>
      <DetailFormNguoiThan
        item={openEdit.item}
        loading={openEdit.loading}
        open={openEdit.open}
        openForm={(open: boolean, item: responseNguoiThan) =>
          setOpenEdit({ ...openEdit, open, item })
        }
        reload={reload}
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
