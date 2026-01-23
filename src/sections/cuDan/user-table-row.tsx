import { useState, useCallback, memo } from 'react';

import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { Label, type LabelColor } from '../../components/label';
import { Iconify } from '../../components/iconify';
import DeleteConfirmationDialog from '../../components/customs/form/deleteForm';
import { toastMessage } from '../../components/customs/toast/toast';
import type { responseCuDan } from '../../models/cudan.model';
import DetailFormCuDan from '../../components/customs/form/detailFormCuDan';
import { cuDanApi } from '../../apis/cuDan.api';
import {  tinhTrangO_Color } from '../../configs/color';

// ----------------------------------------------------------------------

type UserTableRowProps = {
  row: responseCuDan;
  selected: boolean;
  onSelectRow: () => void;
  reload?: () => void;
  editForm: (open: boolean, item: any) => void;
};

export const UserTableRow = memo(function UserTableRow({ 
  row,
  selected,
  onSelectRow,
  reload = () => {},
  editForm,
}: UserTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState({ state: false, itemName: '', idItem: '' });
  const [openDetail, setOpenDetail] = useState({ state: false, itemName: '', idItem: '' });
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleRemove = useCallback(() => {
    setLoading(true);
    cuDanApi
      .delete(row.id)
      .then((res) => {
        if (res.success) {
          toastMessage({ type: 'success', message: res.message });
          reload();
        } else {
          toastMessage({ type: 'error', message: res.message });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [row.id, reload]);

  const handleOpenDetail = useCallback(() => {
    setOpenDetail({ state: true, itemName: row.ho_va_ten, idItem: row.id });
  }, [row.ho_va_ten, row.id]);

  const handleOpenDelete = useCallback(() => {
    setOpenDelete({ state: true, itemName: row.ho_va_ten, idItem: row.ma_cu_dan });
  }, [row.ho_va_ten, row.ma_cu_dan]);

  const handleCloseDetail = useCallback(() => setOpenDetail({ state: false, itemName: '', idItem: '' }), []);
  const handleCloseDelete = useCallback(() => setOpenDelete({ state: false, itemName: '', idItem: '' }), []);

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell component="th" scope="row" sx={{display:"flex"}} >
          <Box
            sx={{
              gap: 1,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Avatar alt={row.ho_va_ten} src={row.anh_chan_dung} />
          </Box>
          <Box  sx={{ display: 'flex', flexDirection: 'column', marginLeft: "10px" }}>
            <Box
              sx={{
                gap: 2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {row.ho_va_ten}
            </Box>
            <Box
              sx={{
                // gap: 2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Label>{row.tuoi}</Label> &nbsp;- &nbsp; <Label  >{row.gioi_tinh}</Label>
            </Box>
          </Box>
        </TableCell>

        <TableCell>{row.cccd}</TableCell>
        <TableCell>
          <Label color={(tinhTrangO_Color[row.tinh_trang_o] as LabelColor) || 'default'}>
            {row.tinh_trang_o}
          </Label>
        </TableCell>
         <TableCell>{row.ngay_bat_dau?.toLocaleString()}</TableCell>
        <TableCell align="right">
          <IconButton onClick={handleOpenPopover}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
        
      </TableRow>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            width: 140,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              [`&.${menuItemClasses.selected}`]: { bgcolor: 'action.selected' },
            },
          }}
        >
          <MenuItem onClick={handleOpenDetail}>
            <Iconify icon="solar:pen-bold" />
            Chi tiết
          </MenuItem>
          <MenuItem
            onClick={handleOpenDelete}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Xóa
          </MenuItem>
        </MenuList>
        <DetailFormCuDan open={openDetail.state} item={row} openForm={handleCloseDetail} reload={reload} />
        <DeleteConfirmationDialog
          onClose={handleCloseDelete}
          onConfirm={() => { 
            handleCloseDelete();
            handleRemove();
          }}
          open={openDelete.state}
          itemName={openDelete.itemName}
          loading={loading}
        />
      </Popover>
    </>
  );
});
