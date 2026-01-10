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
import type { SelectChangeEvent } from '@mui/material/Select';
import { useEffect, useState, useCallback } from 'react';
import type { createCuDan, responseCuDan, updateCuDan } from '../../models/cudan.model';
// import userModel from '../../models/user.model';
// import type { user_Create, user_Info, user_Type, user_Update } from '../../models/user.model';
// import type { roles_Type } from '../../models/role.model';
// import { rolesApi } from '../../apis/roles';
// import { userApi } from '../../apis/user.api';
import Progress from '../../components/customs/progress/progress';
import { toTitleCase } from '../../utils/form_data';
import { cuDanModel, gioiTinh, tinhTranO } from '../../models/cudan.model';

type Props = {
  item: responseCuDan;
  loading: boolean;
  open: boolean;
  editForm: (open: boolean, item: any) => void;
};

export default function UpdateUserForm({ item, loading, open, editForm }: Props) {
  const [formData_cuDan, setFormData_cuDan] = useState<updateCuDan>(cuDanModel.update);
  const [data, setData] = useState<responseCuDan>(item);
  const [isProcessing, set_isProcessing] = useState(false);

  useEffect(() => {
    if (item) {
      setData(item);
    }
  }, [item]);

  const clearData = () => {
    setFormData_cuDan(cuDanModel.update);
  };

  const handleChange_CuDan = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_cuDan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }, []);

  const handleGioiTinhChange = useCallback((e: SelectChangeEvent) => {
    const val = e.target.value as any;
    setFormData_cuDan((prev) => ({ ...prev, gioi_tinh: val }));
    setData((prev) => ({ ...prev, gioi_tinh: val }));
  }, []);

  const handleTinhTrangChange = useCallback((e: SelectChangeEvent) => {
    const val = e.target.value as any;
    setFormData_cuDan((prev) => ({ ...prev, tinh_trang_o: val }));
    setData((prev) => ({ ...prev, tinh_trang_o: val }));
  }, []);

  useEffect(() => {
    if (open) {
      // rolesApi.findAll().then((res) => {
      //     if (res.status === 200) {
      //         setRoles(res.data);
      //     }
      // });
    }
  }, [open]);

  return (
    <Dialog
      open={open}
      onClose={() => {
        // editForm(false, userModel.init)
      }}
      maxWidth="sm" // Đặt kích thước modal nhỏ hơn
      fullWidth
    >
      <DialogTitle>
        <Typography variant="h5">Cập nhật thông tin cư dân</Typography>
      </DialogTitle>

      <DialogContent dividers>
        {loading && <Progress />}
        {!loading && (
          <Box component="form" paddingTop={5} onSubmit={() => {}} noValidate>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={6}>
                <TextField
                  required
                  label="Tên cư dân"
                  name="ho_va_ten"
                  value={toTitleCase(data.ho_va_ten)}
                  onChange={handleChange_CuDan}
                  fullWidth
                  variant="outlined"
                  //   disabled={isProcessing}
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid size={6}>
                <TextField
                  required
                  label="CCCD/CMND"
                  name="cccd"
                  value={data.cccd}
                  onChange={handleChange_CuDan}
                  fullWidth
                  variant="outlined"
                  size="small"
                  type="number"
                  disabled={isProcessing}
                  aria-required
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  required
                  label="Ngày Sinh"
                  name="ngay_sinh"
                  value={data.ngay_sinh}
                  onChange={handleChange_CuDan}
                  fullWidth
                  variant="outlined"
                  size="small"
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  sx={{ mb: 2 }}
                  disabled={isProcessing}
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
                    value={data.gioi_tinh}
                    defaultValue={data.gioi_tinh}
                    disabled={isProcessing}
                    label="Giới Tính"
                    onChange={handleGioiTinhChange}
                  >
                    {gioiTinh.map((value, i) => (
                      <MenuItem key={i} value={value.id} selected={data.gioi_tinh == value.id}>
                        {value.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={12}>
                <TextField
                  required
                  label=" Đia Chỉ"
                  name="dia_chi"
                  value={data.dia_chi}
                  onChange={handleChange_CuDan}
                  fullWidth
                  disabled={isProcessing}
                  variant="outlined"
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <FormControl fullWidth sx={{}}>
                  <InputLabel id="tinh_trang-select-label">Tình trạng ở</InputLabel>
                  <Select
                    variant="outlined"
                    size="small"
                    required
                    labelId="tinh_trang-select-label"
                    id="tinh_trang-select"
                    name="gioi_tinh"
                    value={data.tinh_trang_o}
                    defaultValue={data.tinh_trang_o}
                    disabled={isProcessing}
                    label="Giới Tính"
                    onChange={handleTinhTrangChange}
                  >
                    {tinhTranO.map((value, i) => (
                      <MenuItem key={i} value={value.id} >
                        {value.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            clearData();
            editForm(false, cuDanModel.init);
          }}
          color="inherit"
        >
          Hủy
        </Button>
        <Button
          onClick={() => {
            // handleCreate()
          }}
          variant="contained"
          color="primary"
        >
          Xác nhận
        </Button>
      </DialogActions>
    </Dialog>
  );
}
