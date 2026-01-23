import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import type { responseCuDan } from '../../../models/cudan.model';
import { toTitleCase } from '../../../utils/form_data';
import {
  nguoiThanModel,
  type responseNguoiThan,
  type updateNguoiThan,
} from '../../../models/nguoithan.model';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { cuDanApi } from '../../../apis/cuDan.api';
import { toastMessage } from '../toast/toast';
import DialogTableCuDan from './dialogTableCudan';

type Props = {
  item: responseNguoiThan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseNguoiThan) => void;
  reload?: () => void;
};

export default function DetailFormNguoiThan({
  item,
  loading,
  open,
  openForm,
  reload = () => {},
}: Props) {
  const [formData_nguoiThan, setFormData_nguoiThan] = useState<updateNguoiThan>({});
  const [cudan, setCudan] = useState<responseCuDan[]>([]);
  const [data, setData] = useState<responseNguoiThan>(item);
  const [editState, setEditState] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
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
    setUpdateLoading(true)
    if (editState && Object.keys(formData_nguoiThan).length != 0) {
      nguoiThanApi
        .update({ id: item.id, body: formData_nguoiThan })
        .then((res) => {
          if (res.success) {
            toastMessage({ message: res.message, type: 'success' });
            openForm(false, nguoiThanModel.init);
            reload();
          } else {
            toastMessage({ message: res.message, type: 'error' });
          }
        })
        .finally(() => {
          setUpdateLoading(false)
        });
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
            variant={editState ? 'contained' : 'outlined'}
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
                      disabled={!editState || updateLoading}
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
                      disabled={!editState || updateLoading}
                      aria-required
                      sx={{ mb: 2 }}
                    />
                  </Grid>

                  <Grid size={12}>
                    <TextField
                      required
                      label="Địa chỉ"
                      name="dia_chi_thuong_chu"
                      value={data.dia_chi_thuong_chu}
                      onChange={handleChange_nguoiThan}
                      fullWidth
                      disabled={!editState || updateLoading}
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
                      disabled={!editState || updateLoading}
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
                      disabled={!editState || updateLoading}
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
              variant={loading ? 'outlined' : 'contained'}
              startIcon={loading && <CircularProgress size={20} color="info" />}
              disabled={!editState || updateLoading}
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
