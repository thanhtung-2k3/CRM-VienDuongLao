import React, { useEffect, useState } from 'react';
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
import { roles } from '../../../models/role.model';
import {
  type updateTaiKhoan,
  type responseTaiKhoan,
  taiKhoanModel,
} from '../../../models/taiKhoan.model';
import { taiKhoanApi } from '../../../apis/taiKhoan.api';
import { toastMessage } from '../toast/toast';

type Props = {
  item: responseTaiKhoan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseTaiKhoan) => void;
};
export default function DetailFormTaiKhoan({ item, loading, open, openForm }: Props) {
  const [formData, setFormData] = useState<updateTaiKhoan>({});
  const [data, setData] = useState<responseTaiKhoan>(item);
  const [editState, setEditState] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  const submitUpdate =()=>{
   taiKhoanApi.update(formData, item.id )
   .then((res)=>{
      if(res.success){
        toastMessage({type:"success", message: res.message})
      }else{
        toastMessage({type:"error", message: res.message})
      }
   })
  }
  return (
    <Dialog
      open={open}
      onClose={() => {
        openForm(false, taiKhoanModel.init);
      }}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        <h4>Thông tin tài khoản {data.username}</h4>
        <Button
          onClick={() => {
            setEditState((pre) => !pre);
            setData(item);
            setFormData({});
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
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={6}>
                <TextField
                  required
                  label="Tên tài khoản"
                  name="username"
                  value={data.username}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                    disabled={!editState}
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  label="Email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  fullWidth
                  type="email"
                  variant="outlined"
                    disabled={!editState}
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid size={6}>
                <TextField
                  label="Họ"
                  name="first_name"
                  value={data.first_name}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  size="small"
                    disabled={!editState}
                  aria-required
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  label="Tên"
                  name="last_name"
                  value={data.last_name}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  size="small"
                    disabled={!editState}
                  aria-required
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
                    value={data.role}
                    defaultValue="User"
                    disabled={!editState}
                    label="Giới Tính"
                    onChange={(e) => {
                      setFormData({ ...formData, role: e.target.value as 'User' | 'Admin' });
                      setData({ ...data, role: e.target.value as 'User' | 'Admin' });
                    }}
                  >
                    {roles.map((value, i) => (
                      <MenuItem key={i} value={value.id}>
                        {value.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* <Grid size={6}>
                <TextField
                  required
                  label="Mật khẩu"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  fullWidth
                  //   disabled={loading}
                  variant="outlined"
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid> */}
            </Grid>
          </Grid>
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Button
          onClick={() => {
            openForm(false, taiKhoanModel.init);
            setFormData({});
          }}
          color="primary"
          variant="outlined"
          disabled={!editState}
        >
          {editState && Object.keys(formData).length != 0 ? 'Hủy' : 'Đóng'}
        </Button>

        {editState && (
          <Button
            onClick={() => {
              submitUpdate();
            }}
            color="primary"
            variant="outlined"
            disabled={!editState && Object.keys(formData).length != 0}
          >
            Xác nhận
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
