import { useState, useCallback, memo } from 'react';

import Box from '@mui/material/Box';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { Label } from '../../components/label';
import { Iconify } from '../../components/iconify';
import DeleteConfirmationDialog from '../../components/customs/form/deleteForm';
import { toastMessage } from '../../components/customs/toast/toast';
import type { responseNguoiThan } from '../../models/nguoithan.model';
import { nguoiThanApi } from '../../apis/nguoiThan.api';

// ----------------------------------------------------------------------

export type UserProps = {
  id: string;
  name: string;
  role: string;
  status: string;
  company: string;
  avatarUrl: string;
  isVerified: boolean;
};

type NguoiThanTableRowProps = {
  row: responseNguoiThan;
  selected: boolean;
  onSelectRow: () => void;
  reload?: () => void;
  editForm: (open: boolean, item: responseNguoiThan) => void;
};

export const NguoiThanTableRow = memo(function NguoiThanTableRow({
  row,
  selected,
  onSelectRow,
  reload = () => {},
  editForm,
}: NguoiThanTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState({ state: false, itemName: '', idItem: '' });
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleRemove = useCallback(() => {
    setLoading(true);
    nguoiThanApi
      .delete({ id: row.id })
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
    handleClosePopover();
    editForm(true, row);
  }, [row]);

  const handleOpenDelete = useCallback(() => {
    setOpenDelete({ state: true, itemName: row.ho_va_ten, idItem: row.ma_nguoi_than });
  }, [row.ho_va_ten, row.ma_nguoi_than]);

  const handleCloseDetail = useCallback(() => setOpenDelete({ state: false, itemName: '', idItem: '' }), []);

  const handlePhone = String(row.so_dien_thoai).split('-');

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {row.ho_va_ten}
          </Box>
        </TableCell>

        <TableCell>{row.cccd || 'Chưa có'}</TableCell>

        <TableCell>{row.moi_quan_he}</TableCell>

        <TableCell>{row.email || 'Chưa có '}</TableCell>

        <TableCell>
          {handlePhone[0]}{' '}
          {handlePhone.length - 1 != 0 ? <Label>{`+${handlePhone.length - 1}`}</Label> : ''}{' '}
        </TableCell>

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

          <MenuItem onClick={handleOpenDelete} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Xóa
          </MenuItem>
        </MenuList>
        <DeleteConfirmationDialog
          onClose={handleCloseDetail}
          onConfirm={() => {
            handleCloseDetail();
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
