import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material';
import TableHead from '@mui/material/TableHead';
import React, { useEffect, useState } from 'react';
import type { responseCuDan } from '../../../models/cudan.model';
import { cuDanModel } from '../../../models/cudan.model';
import { toTitleCase } from '../../../utils/form_data';
import {
  nguoiThanModel,
  type responseNguoiThan,
  type updateNguoiThan,
} from '../../../models/nguoithan.model';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { cuDanApi } from '../../../apis/cuDan.api';
import { toastMessage } from '../toast/toast';
import { Iconify } from '../../iconify';
import { Label, type LabelColor } from '../../label';
import { tinhTrangO_Color } from '../../../configs/color';
import DialogTableCuDan from './dialogTableCudan';

const ItemCuDan = ({ id }: { id: string | number }) => {
  const [cuDan, setCuDan] = useState<responseCuDan>(cuDanModel.init);
  useEffect(() => {
    cuDanApi.getId({ id }).then((res) => {
      if (res.success) {
        setCuDan(res.data);
      }
    });
  }, [id]);

  return (
    <>
      <TableRow hover tabIndex={0} style={{ cursor: 'pointer' }}>
        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {cuDan.ho_va_ten}
          </Box>
        </TableCell>
        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {cuDan.cccd}
          </Box>
        </TableCell>
        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {cuDan.gioi_tinh}
          </Box>
        </TableCell>
        <TableCell component="th" scope="row">
          <Label color={(tinhTrangO_Color[cuDan.tinh_trang_o] as LabelColor) || 'default'}>
            {cuDan.tinh_trang_o}
          </Label>
        </TableCell>
        <TableCell align="right">
          <IconButton onClick={() => {}}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>
    </>
  );
};

type Props = {
  item: responseNguoiThan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseNguoiThan) => void;
};

export default function DetailFormNguoiThan({ item, loading, open, openForm }: Props) {
  const [formData_nguoiThan, setFormData_nguoiThan] = useState<updateNguoiThan>({});
  const [cudan, setCudan] = useState<responseCuDan[]>([]);
  const [data, setData] = useState<responseNguoiThan>(item);
  const [editState, setEditState] = useState(false);
  const [openDetailDialogCuDan, setOpenDetailDialogCuDan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });
  const handleChange_nguoiThan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_nguoiThan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitUpdate = () => {
    if (editState && Object.keys(formData_nguoiThan).length != 0) {
      nguoiThanApi
        .update({ id: item.id, body: formData_nguoiThan })
        .then((res) => {
          if (res.success) {
            toastMessage({ message: res.message, type: 'success' });
            openForm(false, nguoiThanModel.init);
          } else {
            toastMessage({ message: res.message, type: 'error' });
          }
        })
        .finally(() => {});
    }
  };

  useEffect(() => {
    if (open) {
      for (let index = 0; index < item.ma_cu_dan.length; index++) {
        cuDanApi.getId({ id: item.ma_cu_dan[index].id }).then((res) => {
          if (res.success) {
            setCudan((pre) => [...pre, res.data]);
          }
        });
      }
    }
    setData(item);
  }, [open]);

    const handleClose = () => {
    setCudan([]);
    setFormData_nguoiThan({});
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => {
          openForm(false, nguoiThanModel.init);
          handleClose();
        }}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle
          id="delete-dialog-title"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
        >
          Thông tin người thân
          <Button
            sx={{ marginRight: '5px' }}
            onClick={() => {
              setOpenDetailDialogCuDan({ state: true, itemName: '', idItem: '' });
            }}
            color="primary"
            variant="outlined"
          >
            Cư dân
          </Button>
          <Button
            onClick={() => {
              setEditState((pre) => !pre);
              setData(item);
              setFormData_nguoiThan({});
            }}
            color="primary"
            variant="outlined"
            disabled={loading}
          >
            Chỉnh sửa
          </Button>
        </DialogTitle>

        <DialogContent style={{ overflow: 'hidden' }}>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={12}>
              <Box component="form" onSubmit={() => {}} noValidate>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid size={6}>
                    <TextField
                      required
                      label="Tên người thân"
                      name="ho_va_ten"
                      value={toTitleCase(data.ho_va_ten)}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      variant="outlined"
                      disabled={!editState}
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid size={6}>
                    <TextField
                      required
                      label="Cccd"
                      name="cccd"
                      value={data.cccd}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      variant="outlined"
                      size="small"
                      type="number"
                      disabled={!editState}
                      aria-required
                      sx={{ mb: 2 }}
                    />
                  </Grid>

                  <Grid size={12}>
                    <TextField
                      required
                      label=" Đia chỉ thường chú"
                      name="dia_chi_thuong_chu"
                      value={data.dia_chi_thuong_chu}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      disabled={!editState}
                      variant="outlined"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid size={6}>
                    <TextField
                      label="Email"
                      name="email"
                      value={data.email}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      disabled={!editState}
                      variant="outlined"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid size={6}>
                    <TextField
                      label="Số điện thoại "
                      name="so_dien_thoai"
                      value={data.so_dien_thoai}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      disabled={!editState}
                      variant="outlined"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        {/* 
      <DialogTitle display="flex" justifyContent="space-between">
        <Box>Thông tin cư dân đã giúp đỡ</Box>
      </DialogTitle>
      <DialogContent style={{ overflow: 'hidden', width: '100%' }}>
        <Table>
          <HeaderTable />
          <TableBody>
          {data.ma_cu_dan.map((value, index) => (
            <ItemCuDan id={value.id} key={index} />
          ))}
          </TableBody>

        </Table>
      </DialogContent> */}

        <DialogActions sx={{ padding: 2 }}>
          <Button
            onClick={() => {
              openForm(false, nguoiThanModel.init);
              handleClose();
            }}
            color="error"
            variant="outlined"
            disabled={loading}
          >
            {editState && Object.keys(formData_nguoiThan).length != 0 ? 'Hủy' : 'Đóng'}
          </Button>

          {editState && (
            <Button
              onClick={() => {
                submitUpdate();
              }}
              color="primary"
              variant="outlined"
              disabled={loading}
            >
              Xác nhận
            </Button>
          )}
        </DialogActions>
      </Dialog>
      <DialogTableCuDan
        open={openDetailDialogCuDan.state}
        item={cudan}
        openForm={() => setOpenDetailDialogCuDan({ state: false, itemName: '', idItem: '' })}
      />
    </>
  );
}

