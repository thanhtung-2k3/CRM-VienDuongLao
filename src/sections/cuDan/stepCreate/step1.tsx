import {
  Box,
  CircularProgress,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import type { createCuDan } from '../../../models/cudan.model';
import { gioiTinh } from '../../../models/cudan.model';
import IDCardFormButtons from './camera/uploadAndScan';
import { toTitleCase } from '../../../utils/form_data';
import { type responseNguoiThan } from '../../../models/nguoithan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';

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
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan[]>([]);
  const [CccdnguoiThan, setCccdNguoiThan] = useState('');
  const debounceCCCD = useDebounce(CccdnguoiThan, 0.5);

  useEffect(() => {
    if (debounceCCCD.length > 7) {
      nguoiThanApi.getIdCard({ idCard: CccdnguoiThan }).then((res) => {
        if (res.success) {
          setNguoiThan([res.data]);
        } else {
          setNguoiThan([]);
        }
      });
    }
  }, [debounceCCCD]);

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
          <TextField
            required
            name="ngay_sinh"
            value={formData_cuDan.ngay_sinh}
            onChange={handleChange_CuDan}
            fullWidth
            variant="outlined"
            size="small"
            type="date"

            sx={{ mb: 1 }}
            disabled={isProcessingId}
          />
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth sx={{}}>
            <InputLabel id="role-select-label">Giới Tính</InputLabel>
            <Select
              variant="outlined"
              size="small"
              required
              labelId="role-select-label"
              id="gioi_tinh-select"
              name="gioi_tinh"
              value={formData_cuDan.gioi_tinh}
              defaultValue={formData_cuDan.gioi_tinh}
              disabled={isProcessingId}
              label="Giới Tính"
              onChange={(e) => setFormData_cuDan({ ...formData_cuDan, gioi_tinh: e.target.value })}
            >
              {gioiTinh.map((item, i) => (
                <MenuItem key={i} value={item.id}>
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
