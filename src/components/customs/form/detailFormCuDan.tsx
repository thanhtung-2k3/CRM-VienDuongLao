import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useRef, useState } from 'react';
import type { responseCuDan, updateCuDan } from '../../../models/cudan.model';
import { cuDanModel, gioiTinh, tinhTranO } from '../../../models/cudan.model';
import { toTitleCase } from '../../../utils/form_data';
import { cuDanApi } from '../../../apis/cuDan.api';
import { toastMessage } from '../toast/toast';
import DialogTableNguoiThan from './dialogTableNguoiThan';

type Props = {
  item: responseCuDan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
};

export default function DetailFormCuDan({ item, loading, open, openForm }: Props) {
  const [formData_cuDan, setFormData_cuDan] = useState<updateCuDan>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [data, setData] = useState<responseCuDan>(item);
  const [editState, setEditState] = useState(false);
  const [openDetailDialogNguoiThan, setOpenDetailDialogNguoiThan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });

  const handleChange_CuDan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_cuDan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitUpdate = () => {
    if (editState && Object.keys(formData_cuDan).length != 0) {
      cuDanApi
        .update({ id: item.id, body: formData_cuDan })
        .then((res) => {
          if (res.success) {
            toastMessage({ message: res.message, type: 'success' });
            openForm(false, cuDanModel.init);
          } else {
            toastMessage({ message: res.message, type: 'error' });
          }
        })
        .finally(() => {});
    }
  };
  return (
    <>
      <Dialog
        maxWidth="md"
        open={open}
        onClose={() => {
          openForm(false, cuDanModel.init);
        }}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle
          id="delete-dialog-title"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
        >
          <h4>Thông tin {data.ho_va_ten}</h4>
          <Box>
            <Button
              sx={{ marginRight: '5px' }}
              onClick={() => setOpenDetailDialogNguoiThan ({ state: true, itemName: item.ho_va_ten, idItem: item.id })}
              color="primary"
              variant="outlined"
              disabled={loading}
            >
              Xem người thân
            </Button>
            <Button
              onClick={() => {
                setEditState((pre) => !pre);
                setData(item);
                setFormData_cuDan({});
              }}
              color="primary"
              variant="outlined"
              disabled={loading}
            >
              Chỉnh sửa
            </Button>
          </Box>
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={4}>
                <div style={{ marginTop: '5%', textAlign: 'center' }}>
                  <img
                    src={String(data.anh_chan_dung)}
                    alt="create user"
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      maxHeight: '350px',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                {editState && (
                  <Grid size={12} marginTop={2}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      onClick={() => fileInputRef.current?.click()}
                      sx={{
                        flexGrow: 1,
                        padding: '6px 8px',
                        borderColor: 'divider',
                        color: 'primary.main',
                      }}
                    >
                      Tải lên cư dân
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      style={{ display: 'none' }}
                      ref={fileInputRef}
                      // onChange={handleFileUpload}
                    />
                  </Grid>
                )}
              </Grid>
              <Grid size={8}>
                <Box component="form" onSubmit={() => {}} noValidate>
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
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        size="small"
                        type="number"
                        disabled={!editState}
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
                        disabled={!editState}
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
                          disabled={!editState}
                          label="Giới Tính"
                          onChange={(e) => {
                            setFormData_cuDan({ ...formData_cuDan, gioi_tinh: e.target.value });
                            setData({ ...data, gioi_tinh: e.target.value });
                          }}
                        >
                          {gioiTinh.map((value, i) => (
                            <MenuItem key={i} value={value.id}>
                              {value.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={6}>
                      <TextField
                        required
                        label="Ngày vào"
                        name="ma_cu_dan"
                        value={data.ngay_bat_dau}
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        disabled={!editState}
                        size="small"
                        type="date"
                        sx={{ mb: 2 }}
                      />
                    </Grid>

                    <Grid size={6}>
                      <FormControl fullWidth sx={{}}>
                        <InputLabel id="role-select-label">Tình trạng ở</InputLabel>
                        <Select
                          variant="outlined"
                          size="small"
                          required
                          labelId="role-select-label"
                          id="gioi_tinh-select"
                          name="gioi_tinh"
                          value={data.tinh_trang_o}
                          disabled={!editState}
                          label="Tình trạng ở"
                          onChange={(e) => {
                            setFormData_cuDan({ ...formData_cuDan, tinh_trang_o: e.target.value });
                            setData({ ...data, tinh_trang_o: e.target.value });
                          }}
                        >
                          {tinhTranO.map((value, i) => (
                            <MenuItem key={i} value={value.id}>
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
                        disabled={!editState}
                        variant="outlined"
                        size="small"
                        sx={{ mb: 2 }}
                      />
                    </Grid>

                    <Grid size={12}>
                      <TextField
                        required
                        label="Tình trạng sức khỏe"
                        name="tinh_trang_suc_khoe"
                        value={data.tinh_trang_suc_khoe}
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        disabled={!editState}
                        size="small"
                        multiline
                        rows={4}
                        sx={{ mb: 2 }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ padding: 2 }}>
          <Button
            onClick={() => {
              openForm(false, cuDanModel.init);
              setFormData_cuDan({});
            }}
            color="primary"
            variant="outlined"
            disabled={loading}
          >
            {editState && Object.keys(formData_cuDan).length != 0 ? 'Hủy' : 'Đóng'}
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
      <DialogTableNguoiThan
        open={openDetailDialogNguoiThan.state}
        item={item}
        openForm={() => setOpenDetailDialogNguoiThan({ state: false, itemName: '', idItem: '' })}
      />
    </>
  );
}
