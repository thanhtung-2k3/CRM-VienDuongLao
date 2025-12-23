import { useState, useCallback, useEffect } from 'react';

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
import { type responseBaoCao } from '../../models/baocao.model';
import { Avatar, AvatarGroup, Box } from '@mui/material';
import { colorBaoCao } from '../../configs/color';
import { removeTonesAndSpaces } from '../../utils/format-string';
import DetailFormBaoCao from '../../components/customs/form/detailFormBaoCao';

// ----------------------------------------------------------------------

type UserTableRowProps = {
  row: responseBaoCao;
  selected: boolean;
  onSelectRow: () => void;
  reload?: () => void;
  editForm: (open: boolean, item: responseBaoCao) => void;
};

export function BaoCaoTableRow({
  row,
  selected,
  onSelectRow,
  reload = () => {},
  editForm,
}: UserTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [openDetail, setOpenDetail] = useState({ state: false, itemName: '', idItem: '' });
 
  const [openDelete, setOpenDelete] = useState({ state: false, itemName: '', idItem: '' });
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleRemove = () => {
    // setLoading(true);
    // taiKhoanApi
    //   .delete(row.id)
    //   .then((res) => {
    //     if (res.success) {
    //       toastMessage({ type: 'success', message: res.message });
    //       reload();
    //     } else {
    //       toastMessage({ type: 'error', message: res.message });
    //     }
    //   })
    //   .finally(() => {
    //     setLoading(false);
    //   });

  
  };

    useEffect(()=>{
      console.log(removeTonesAndSpaces(row.loai_bao_cao))
    },[])

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell
          component="th"
          scope="row"
          sx={{
            maxWidth: 120, // Bạn có thể chỉnh con số này tùy theo cột
            whiteSpace: 'discard',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {row.ten_cu_dan}
          </Box>
        </TableCell>
        <TableCell>{row.ngay_chup_bao_cao}</TableCell>
        <TableCell>
          <Label color={(colorBaoCao[removeTonesAndSpaces(row.loai_bao_cao) as "Hangngay" | "Hangthang" | "Hangtuan"] as LabelColor) || 'default'}>{row.loai_bao_cao}</Label>
        </TableCell>

        <TableCell sx={{
          display: "flex",
          alignItems:"center",
          justifyContent :"Left"
        }}>
          <AvatarGroup max={2}>
            {row.anh_bao_cao?.map((url, index) => (
              <Avatar alt={row.ma_bao_cao[0].value + index} src={url} />
            ))}
          </AvatarGroup>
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
          <MenuItem
            onClick={() => {
              setOpenDetail({ state: true, itemName: row.ma_cu_dan, idItem: row.id.toString() });
            }}
          >
            <Iconify icon="solar:pen-bold" />
            Chi tiết
          </MenuItem>

          <MenuItem
            onClick={() => {
              // setOpenDelete({ state: true, itemName: row.username, idItem: row.id.toString() });
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Xóa
          </MenuItem>
        </MenuList>

        <DeleteConfirmationDialog
          onClose={() => setOpenDelete({ state: false, itemName: '', idItem: '' })}
          onConfirm={() => {
            setOpenDelete({ state: false, itemName: '', idItem: '' });
            handleRemove();
          }}
          open={openDelete.state}
          itemName={openDelete.itemName}
          loading={loading}
        />
        <DetailFormBaoCao
          open={openDetail.state}
          item={row}
          openForm={() => setOpenDetail({ state: false, itemName: '', idItem: '' })}
        />
      </Popover>
    </>
  );
}
