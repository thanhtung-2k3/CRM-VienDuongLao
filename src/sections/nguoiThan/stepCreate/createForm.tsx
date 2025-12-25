import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { type createNguoiThan, moiQuanHe, nguoiThanModel } from '../../../models/nguoithan.model';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { toastMessage } from '../../../components/customs/toast/toast';

type Prop = {
  open: boolean;
  handleClose: () => void;
  reload: () => void;
};

export default function CreateForm({ open, handleClose, reload }: Prop) {
  // const [formData_cuDan, setFormData_cuDan] = useState<createCuDan>(cuDanModel.create);
  const [formData_nguoiThan, setFormData_nguoiThan] = useState<createNguoiThan>(
    nguoiThanModel.create
  );

  const handleChange_NguoiThan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_nguoiThan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const clearData = () => {
    setFormData_nguoiThan(nguoiThanModel.create);
  };

  const handleCreate = () => {
    nguoiThanApi.create({ data: formData_nguoiThan }).then((res) => {
      if (res.success) {
        toastMessage({ type: 'success', message: res.message });
        handleClose();
        reload();
      } else {
        toastMessage({ type: 'error', message: res.message });
      }
    });
  };
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h5">Thêm người thân</Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Box>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={6}>
              <TextField
                required
                label="Tên người thân"
                name="ho_va_ten"
                value={formData_nguoiThan.ho_va_ten}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid size={6}>
              <TextField
                required
                label="Cccd"
                name="cccd"
                value={formData_nguoiThan.cccd}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                size="small"
                type="number"
                aria-required
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                required
                label="Số điện thoại"
                name="so_dien_thoai"
                value={formData_nguoiThan.so_dien_thoai}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                type="number"
                size="small"
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                // required
                label="Email"
                name="email"
                value={formData_nguoiThan.email}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                size="small"
                type="email"
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid size={3}>
              <FormControl fullWidth sx={{}}>
                <InputLabel id="role-select-label">Mối quan hệ</InputLabel>
                <Select
                  variant="outlined"
                  size="small"
                  required
                  labelId="role-select-label"
                  id="gioi_tinh-select"
                  name="moi_quan_he"
                  value={formData_nguoiThan.moi_quan_he}
                  defaultValue="con"
                  label="Mối quan hệ"
                  onChange={(e) => {
                    setFormData_nguoiThan({
                      ...formData_nguoiThan,
                      moi_quan_he: e.target.value as
                        | 'Con'
                        | 'Cháu'
                        | 'Vợ chồng'
                        | 'Anh chị em'
                        | 'Khác',
                    });
                  }}
                >
                  {moiQuanHe.map((item, i) => (
                    <MenuItem key={item.value + i} value={item.value}>
                      {item.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={9}>
              <TextField
                required
                label=" Đia Chỉ"
                name="dia_chi_thuong_tru"
                value={formData_nguoiThan.dia_chi_thuong_tru}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Ghi chú"
                name="ghi_chu"
                value={formData_nguoiThan.ghi_chu}
                onChange={handleChange_NguoiThan}
                fullWidth
                variant="outlined"
                size="small"
                multiline
                rows={4}
                sx={{ mb: 2 }}
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            handleClose();
            clearData();
          }}
          color="inherit"
        >
          Hủy
        </Button>

        <Button onClick={handleCreate} type="submit" variant="contained" color="primary">
          Tạo
        </Button>
      </DialogActions>
    </Dialog>
  );
}
