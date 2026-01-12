import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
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
import { ColorFiled } from '../../configs/color';
import type { responseTaiKhoan } from '../../models/taiKhoan.model';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import DetailFormTaiKhoan from '../../components/customs/form/detailFormTaiKoan';
import UpdatePassword from '../../components/customs/form/updatePassword';
import SendMailConfirmDialog from '../../components/customs/form/confirmSendEmail';

// ----------------------------------------------------------------------

type UserTableRowProps = {
  row: responseTaiKhoan;
  selected: boolean;
  onSelectRow: () => void;
  reload?: () => void;
  editForm: (open: boolean, item: responseTaiKhoan) => void;
};

export function TaiKhoanTableRow({
  row,
  selected,
  onSelectRow,
  reload = () => {},
  editForm,
}: UserTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [openDetail, setOpenDetail] = useState({ state: false, itemName: '', idItem: '' });
  const [openUpdatePassword, setOpenUpdatePassword] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });
  const [openDelete, setOpenDelete] = useState({ state: false, itemName: '', idItem: '' });
  const [openSend, setOpenSend] = useState({ state: false, itemName: '', idItem: '' });

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleRemove = () => {
    setLoading(true);
    taiKhoanApi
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
  };

  const handleSend = ()=>{
    taiKhoanApi.send(row.id)
    .then((res)=>{
      if(res.success){
        toastMessage({type:"success", message :res.message})
      }else{
        toastMessage({type:"error", message :res.message})

      }
    })
  }

  const handleOpenDetail = useCallback(() => {
    setOpenDetail({ state: true, itemName: row.last_name, idItem: row.id.toString() });
  }, [row]);

  const handleOpenUpdatePassword = useCallback(() => {
    setOpenUpdatePassword({ state: true, itemName: row.last_name, idItem: row.id.toString() });
  }, [row]);

  const handleOpenSend = useCallback(() => {
    setOpenSend({ state: true, itemName: row.last_name, idItem: row.id.toString() });
  }, [row]);

  const handleOpenDelete = useCallback(() => {
    setOpenDelete({ state: true, itemName: row.last_name, idItem: row.id.toString() });
  }, [row]);

  const handleCloseDelete = useCallback(() => {
    setOpenDelete({ state: false, itemName: '', idItem: '' });
  }, []);

  const handleCloseDetail = useCallback(() => {
    setOpenDetail({ state: false, itemName: '', idItem: '' });
  }, []);

  const handleCloseSend = useCallback(() => {
    setOpenSend({ state: false, itemName: '', idItem: '' });
  }, []);

  const handleCloseUpdatePassword = useCallback(() => {
    setOpenUpdatePassword({ state: false, itemName: '', idItem: '' });
  }, []);

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell>{row.email}</TableCell>
        <TableCell>
          <Label color={(ColorFiled[row.role] as LabelColor) || 'default'}>{row.role}</Label>
        </TableCell>
        <TableCell>
          <Label color={(ColorFiled[row.status] as LabelColor) || 'default'}>{row.status}</Label>
        </TableCell>
        {/*  */}
        <TableCell>
          <Label>{ row.last_login != null ? new Date(row.last_login).toLocaleString() : "Chưa có thông tin"}</Label>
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
            width: 150,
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
            onClick={handleOpenUpdatePassword}
          >
            <Iconify icon="solar:pen-bold" />
            Đổi mật khẩu
          </MenuItem>
           <MenuItem
            onClick={handleOpenSend}
          >
            <Iconify icon="solar:pen-bold" />
            Gửi mail
          </MenuItem>
          <MenuItem
            onClick={handleOpenDelete}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Xóa
          </MenuItem>
        </MenuList>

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
        <DetailFormTaiKhoan
          open={openDetail.state}
          item={row}
          openForm={handleCloseDetail}
          reload={reload}
        />
        
        <SendMailConfirmDialog 
          onClose={handleCloseSend}
          onConfirm={() => {
            handleCloseSend();
            handleSend(); 
          }}
          open={openSend.state}
          itemName={openSend.itemName}
          loading={loading}
        />
        <UpdatePassword
          open={openUpdatePassword.state}
          item={row}
          openForm={handleCloseUpdatePassword}
        />
      </Popover>
    </>
  );
}
