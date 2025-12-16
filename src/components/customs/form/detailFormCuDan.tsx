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
import React, { useEffect, useRef, useState } from 'react';
import type { responseCuDan, updateCuDan } from '../../../models/cudan.model';
import { cuDanModel, gioiTinh, tinhTranO } from '../../../models/cudan.model';
import { toTitleCase } from '../../../utils/form_data';
import { nguoiThanModel } from '../../../models/nguoithan.model';
import type { responseNguoiThan } from '../../../models/nguoithan.model';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { cuDanApi } from '../../../apis/cuDan.api';
import { toastMessage } from '../toast/toast';
import { useDebounce } from 'minimal-shared/hooks';

const ItemNguoiThan = ({ id }: { id: string | number }) => {
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan>(nguoiThanModel.init);
  useEffect(() => {
    nguoiThanApi.getId(id).then((res) => {
      if (res.success) {
        setNguoiThan(res.data);
      }
    });
  }, [id]);

  return (
    <Grid container spacing={2} sx={{ mt: 1 }} key={id}>
      <Grid size={4}>{nguoiThan.ho_va_ten}</Grid>
      <Grid size={3}>{nguoiThan.cccd}</Grid>
      <Grid size={2}>{nguoiThan.moi_quan_he}</Grid>
      <Grid size={3}>{nguoiThan.so_dien_thoai}</Grid>
    </Grid>
  );
};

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
    <Dialog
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
        <h4>Thông tin cư dân {data.ho_va_ten}</h4>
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
      </DialogTitle>

      <DialogContent style={{ overflow: 'hidden' }}>
        <DialogContentText id="delete-dialog-description">
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={4}>
              <div style={{ marginTop: '5%', textAlign: 'center' }}>
                <img
                  src={String(data.anh_chan_dung)}
                  alt="create user"
                  style={{ width: '100%', borderRadius: '8px' }}
                />
              </div>
              {editState && (
                <Grid size={12} marginTop={2}>
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    onClick={() => fileInputRef.current?.click()}
                    // startIcon={<UploadIcon />}
                    sx={{
                      flexGrow: 1,
                      padding: '8px 16px',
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
                    //   onChange={handleFileUpload}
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
                  <Grid size={6}>
                    <TextField
                      required
                      label="Tuổi"
                      name="tuoi"
                      value={data.tuoi}
                      onChange={handleChange_CuDan}
                      fullWidth
                      disabled
                      variant="outlined"
                      size="small"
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
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </DialogContentText>
      </DialogContent>

      <DialogTitle display="flex" justifyContent="space-between">
        <Box>Thông tin người thân</Box>
        <Box>
          <TextField
            label="Tìm người thân"
            name="dia_chi"
            value={CccdnguoiThan}
            onChange={(e) => setCccdNguoiThan(e.target.value)}
            fullWidth
            variant="outlined"
            size="small"
            sx={{ mb: 2 }}
          />
        </Box>
      </DialogTitle>
      <DialogContent style={{ overflow: 'hidden' }}>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid size={4}>Họ và tên</Grid>
          <Grid size={3}>CCCD/CMNN</Grid>
          <Grid size={2}>Quan hệ</Grid>
          <Grid size={3}>Số điện thoại</Grid>
        </Grid>
        {data.ma_nguoi_than.map((value, index) => (
          <ItemNguoiThan id={value.id} key={index} />
        ))}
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
  );
}
