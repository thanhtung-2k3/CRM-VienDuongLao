import { useState, useCallback } from 'react';

import Popover from '@mui/material/Popover';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';

import { useRouter } from '../../routes/hooks';
import { Box, Button, MenuItem, menuItemClasses } from '@mui/material';
import { icon } from '../../layouts/nav-config-dashboard';
import { Iconify } from '../iconify';
import CreateFormKyThanhToan from '../customs/form/create/createFormKyThanhToan';
import DeleteConfirmationDialog from '../customs/form/deleteForm';
import { type responseKyDongPhi } from '../../models/kyDongPhi.model';
import { KyDongPhiApi } from '../../apis/kyDongPhiApi.api';
import { toastMessage } from '../customs/toast/toast';

export function KyThanhToanPopover({ reload = () => {} }: { reload?: () => void }) {
  const [openCreate, setOpenCreate] = useState({ open: false, item: '', loading: false });

  const router = useRouter();
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);
  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const data = [
    {
      id: 0,
      title: 'Tạo kỳ thanh toán',
      openFunc: () => setOpenCreate((pre) => ({ ...pre, open: true })),
    },
    { id: 1, title: 'Xuất xuất báo cáo', openFunc: () => {} },
  ];

  return (
    <>
      <Button
        variant="contained"
        onClick={handleOpenPopover}
        endIcon={icon('ic_arrowDown', '', 18)}
        sx={{
          bgcolor: '#004d40',
          borderRadius: 2,
        }}
      >
        Chức năng
      </Button>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: { width: 200 },
          },
        }}
      >
        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuList
          disablePadding
          sx={{
            p: 1,
            gap: 0.5,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' },
              [`&.${menuItemClasses.selected}`]: {
                color: 'text.primary',
                bgcolor: 'action.selected',
                fontWeight: 'fontWeightSemiBold',
              },
            },
          }}
        >
          {data.map((option) => (
            <MenuItem key={option.title} onClick={option.openFunc}>
              {option.title}
            </MenuItem>
          ))}
        </MenuList>

        <Divider sx={{ borderStyle: 'dashed' }} />
      </Popover>

      <CreateFormKyThanhToan
        open={openCreate.open}
        handleClose={() => setOpenCreate((pre) => ({ ...pre, open: false }))}
        reload={reload}
      />
    </>
  );
}

export function KyThanhToanItem_Menu({
  kyDongPhi,
  reload = () => {},
}: {
  kyDongPhi: responseKyDongPhi;
  reload?: () => void;
}) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);
  const [openDelete, setOpenDelete] = useState({ state: false, itemName: '', idItem: '' });
  const handleCloseDelete = useCallback(
    () => setOpenDelete({ state: false, itemName: '', idItem: '' }),
    []
  );
  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleOpenDelete = useCallback(() => {
    setOpenDelete({ state: true, itemName: kyDongPhi.ten_cu_dan, idItem: '' });
  }, [kyDongPhi.ten_cu_dan]);

  const handleRemove = useCallback(() => {
    setLoading(true);
    KyDongPhiApi.delete(kyDongPhi.id)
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
  }, [kyDongPhi.id]);

  return (
    <>
      <Box
        component="button"
        onClick={handleOpenPopover}
        height={30}
        width={30}
        sx={{
          display: 'flex',
          border: 'none',
          borderRadius: 2,
          mr: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon('ic_menu', '#637381', 22)}
      </Box>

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
          {kyDongPhi.trang_thai == 'Chưa thanh toán' && (
            <MenuItem>
              <Iconify icon="solar:pen-bold" />
              Thanh toán
            </MenuItem>
          )}

          <MenuItem onClick={handleOpenDelete} sx={{ color: 'error.main' }}>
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
      </Popover>
    </>
  );
}
