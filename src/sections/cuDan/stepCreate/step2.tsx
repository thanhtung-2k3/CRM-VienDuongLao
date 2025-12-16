import { Box, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import React from 'react';
import { moiQuanHe, type createNguoiThan } from '../../../models/nguoithan.model';

export default function Step2({
  formData_nguoiThan,
  handleChange_NguoiThan,
  setFormData_nguoiThan,
}: {
  formData_nguoiThan: createNguoiThan;
  handleChange_NguoiThan: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setFormData_nguoiThan: React.Dispatch<React.SetStateAction<any>>;
}) {
  return (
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
          type="text"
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
          required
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
            label="Mối quan hệ"
            onChange={(e) =>
              setFormData_nguoiThan({ ...formData_nguoiThan, moi_quan_he: e.target.value })
            }
          >
            <MenuItem value="">
              <em>Select Role</em>
            </MenuItem>
            {moiQuanHe.map((item, i) => (
              <MenuItem key={i} value={item.value}>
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
          name="dia_chi_thuong_chu"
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
  );
}
