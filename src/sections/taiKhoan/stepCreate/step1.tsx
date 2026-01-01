import { FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import React, { useState } from 'react';
import { type createTaiKhoan } from '../../../models/taiKhoan.model';
import { roles } from '../../../models/role.model';
import { type responseCuDan } from '../../../models/cudan.model';

export default function Step1({
  formData,
  handleChange,
  setFormData,
  cuDan,
}: {
  formData: createTaiKhoan;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setFormData: React.Dispatch<React.SetStateAction<createTaiKhoan>>;
  cuDan: responseCuDan[];
}) {
  const [loading, setLoading] = useState(false);
  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      <Grid size={6}>
        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          type="email"
          variant="outlined"
          disabled={loading}
          size="small"
          sx={{ mb: 2 }}
        />
      </Grid>

      <Grid size={6}>
        <FormControl fullWidth sx={{}}>
          <InputLabel id="role-select-label">Vai trò</InputLabel>
          <Select
            variant="outlined"
            size="small"
            required
            labelId="role-select-label"
            id="gioi_tinh-select"
            name="gioi_tinh"
            value={formData.role}
            defaultValue="User"
            disabled={loading}
            label="Giới Tính"
            onChange={(e) => setFormData({ ...formData, role: e.target.value as 'User' | 'Admin' })}
          >
            {roles.map((item, i) => (
              <MenuItem key={item.name + i} value={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid size={6}>
        <TextField
          label="Họ"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          fullWidth
          variant="outlined"
          size="small"
          disabled={loading}
          aria-required
          sx={{ mb: 2 }}
        />
      </Grid>

      <Grid size={6}>
        <TextField
          label="Tên"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          fullWidth
          variant="outlined"
          size="small"
          disabled={loading}
          aria-required
          sx={{ mb: 2 }}
        />
      </Grid>

      <Grid size={6}>
        <TextField
          required
          label="Mật khẩu"
          name="password"
          value={formData.password}
          onChange={handleChange}
          fullWidth
          disabled={loading}
          variant="outlined"
          size="small"
          sx={{ mb: 2 }}
        />
      </Grid>

      {formData.role === 'User' && (
        <Grid size={6}>
          <TextField
            required
            label="Cư dân"
            name="cu_dan_id"
            value={cuDan[0]?.ho_va_ten || ''}
            fullWidth
            disabled
            variant="outlined"
            size="small"
            sx={{ mb: 2 }}
          />
        </Grid>
      )}
    </Grid>
  );
}
