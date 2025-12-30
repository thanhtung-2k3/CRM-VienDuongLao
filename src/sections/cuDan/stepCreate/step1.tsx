import { FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import type { createCuDan } from '../../../models/cudan.model';
import { gioiTinh } from '../../../models/cudan.model';
import { toTitleCase } from '../../../utils/form_data';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

export default function Step1({
  formData_cuDan,
  handleChange_CuDan,
  setFormData_cuDan,
}: {
  formData_cuDan: createCuDan;
  handleChange_CuDan: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setFormData_cuDan: React.Dispatch<React.SetStateAction<createCuDan>>;
}) {
  const [isProcessingId, setIsProcessingId] = useState(false);
  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      <Grid size={6}>
        <TextField
          required
          label="Tên cư dân"
          name="ho_va_ten"
          value={toTitleCase(formData_cuDan.ho_va_ten)}
          onChange={handleChange_CuDan}
          fullWidth
          variant="outlined"
          disabled={isProcessingId}
          size="small"
          sx={{ mb: 1 }}
        />
      </Grid>
      <Grid size={6}>
        <TextField
          required
          label="CMND/CCCD"
          name="cccd"
          value={formData_cuDan.cccd}
          onChange={handleChange_CuDan}
          fullWidth
          variant="outlined"
          size="small"
          type="number"
          disabled={isProcessingId}
          aria-required
          sx={{ mb: 1 }}
        />
      </Grid>

      <Grid size={6}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            slotProps={{
              textField: {
                size: 'small',
                sx: {
                  '& .MuiInputBase-root': {
                    height: '40px',
                  },
                  '& .MuiInputLabel-root': {
                    lineHeight: '1.43em',
                  },
                },
              },
            }}
            label="Ngày sinh"
            format="DD-MM-YYYY"
            value={formData_cuDan.ngay_sinh ? dayjs(formData_cuDan.ngay_sinh) : null}
            onChange={(newvalue) => {
              console.log('Selected date:', newvalue?.format('YYYY-MM-DD'));
              setFormData_cuDan({
                ...formData_cuDan,
                ngay_sinh: newvalue != null ? newvalue.format('YYYY-MM-DD') : null,
              });
            }}
          />
        </LocalizationProvider>
        {/* <TextField
            required
            type='date'
            name="ngay_sinh"
            value={formData_cuDan.ngay_sinh}
            onChange={handleChange_CuDan}
            fullWidth
            /> */}
      </Grid>
      <Grid size={6}>
        <FormControl fullWidth sx={{}}>
          <InputLabel id="role-select-label">Giới Tính</InputLabel>
          <Select
            variant="outlined"
            size="small"
            labelId="role-select-label"
            id="gioi_tinh-select"
            name="gioi_tinh"
            value={formData_cuDan.gioi_tinh}
            defaultValue="Nam"
            disabled={isProcessingId}
            label="Giới tính"
            onChange={(e) =>
              setFormData_cuDan({
                ...formData_cuDan,
                gioi_tinh: e.target.value as 'Nam' | 'Nữ' | 'Khác',
              })
            }
          >
            {gioiTinh.map((item, i) => (
              <MenuItem key={i} value={item.name}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid size={12}>
        <TextField
          required
          label=" Địa Chỉ"
          name="dia_chi"
          value={formData_cuDan.dia_chi}
          onChange={handleChange_CuDan}
          fullWidth
          disabled={isProcessingId}
          variant="outlined"
          size="small"
          sx={{ mb: 1 }}
        />
      </Grid>
    </Grid>
  );
}
