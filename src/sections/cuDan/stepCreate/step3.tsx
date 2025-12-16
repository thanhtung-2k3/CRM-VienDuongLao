import { Box, Grid, TextField } from '@mui/material';
import React, { useState } from 'react';
import type { createCuDan } from '../../../models/cudan.model';

export default function Step3({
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
          label="Phí đóng"
          name="phi_dong"
          value={formData_cuDan.phi_dong}
          onChange={handleChange_CuDan}
          fullWidth
          variant="outlined"
          size="small"
          type="number"
          sx={{ mb: 2 }}
          disabled={isProcessingId}
        />
      </Grid>
      <Grid size={6}>
        <TextField
          required
          label="Ngày Bắt đầu"
          name="ngay_bat_dau"
          value={formData_cuDan.ngay_bat_dau}
          onChange={handleChange_CuDan}
          fullWidth
          variant="outlined"
          size="small"
          type="date"
          defaultValue={new Date().toISOString().split('T')[0]}
          sx={{ mb: 2 }}
          disabled={isProcessingId}
        />
      </Grid>
      <Grid size={12} marginBottom={2}>
        <TextField
          label="Tình trạng sức khỏe"
          name="tinh_trang_suc_khoe"
          value={formData_cuDan.tinh_trang_suc_khoe}
          onChange={handleChange_CuDan}
          fullWidth
          placeholder=""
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
