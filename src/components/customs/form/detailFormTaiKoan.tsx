import React, { use, useCallback, useState } from 'react';
import {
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
  Typography,
} from '@mui/material';
import { roles } from '../../../models/role.model';
import {
  type updateTaiKhoan,
  type responseTaiKhoan,
  taiKhoanModel,
  status,
} from '../../../models/taiKhoan.model';
import { taiKhoanApi } from '../../../apis/taiKhoan.api';
import { toastMessage } from '../toast/toast';
import DialogFindTableCuDan from './dialogFindTableCuDan';
import { type responseCuDan } from '../../../models/cudan.model';

type Props = {
  item: responseTaiKhoan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseTaiKhoan) => void;
  reload?: () => void;
};
export default function DetailFormTaiKhoan({
  item,
  loading,
  open,
  openForm,
  reload = () => {},
}: Props) {
  const [formData, setFormData] = useState<updateTaiKhoan>({});
  const [data, setData] = useState<responseTaiKhoan>(item);
  const [editState, setEditState] = useState(false);
  const [cuDan, setCuDan] = useState<responseCuDan[]>([]);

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

  const handleClose = useCallback(() => {
    openForm(false, taiKhoanModel.init);
    setFormData({});
  }, []);

  const submitUpdate = () => {
    taiKhoanApi.update(formData, item.id).then((res) => {
      if (res.success) {
        toastMessage({ type: 'success', message: res.message });
        handleClose();
        reload();
      } else {
        toastMessage({ type: 'error', message: res.message });
      }
    });
  };

  const openFindDialog = useCallback(
    () => setDialogFindCuDan({ state: true, itemName: 'Cư dân', idItem: '' }),
    []
  );
  const closeFindDialog = useCallback(
    () => setDialogFindCuDan({ state: false, itemName: '', idItem: '' }),
    []
  );
  const [dialogFindCuDan, setDialogFindCuDan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        <Typography sx={{fontSize:19, fontWeight:600}}>Thông tin tài khoản</Typography>
        <Button
          onClick={() => {
            setEditState((pre) => !pre);
            setData(item);
            setFormData({});
          }}
          color="primary"
          variant={editState ? 'outlined' : 'contained'}
          disabled={loading}
        >
          Chỉnh sửa
        </Button>

        {data.role === 'User' && (
          <Button
            sx={{ marginRight: '5px' }}
            onClick={openFindDialog}
            color="primary"
            variant="outlined"
            disabled={loading}
          >
            Xem cư dân
          </Button>
        )}
      </DialogTitle>
      <DialogContent style={{ overflow: 'hidden' }}>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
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
                  <InputLabel id="role-select-label">Trạng thái</InputLabel>
                  <Select
                    variant="outlined"
                    size="small"
                    required
                    labelId="role-select-label"
                    id="status-select"
                    name="status"
                    value={data.status}
                    defaultValue="Active"
                    disabled={!editState}
                    label="Trạng thái"
                    onChange={(e) => {
                      setFormData({ ...formData, status: e.target.value as 'Active' | 'Disable' });
                      setData({ ...data, status: e.target.value as 'Active' | 'Disable' });
                    }}
                  >
                    {status.map((value, i) => (
                      <MenuItem key={i} value={value.id}>
                        {value.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
                    disabled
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

              {data.role === 'User' && (
                <Grid size={6}>
                  <TextField
                    required
                    disabled
                    label="Cư dân"
                    name="ma_cu_dan"
                    value={!cuDan[0]?.ma_cu_dan ? data.ma_cu_dan[0]?.value : cuDan[0]?.ma_cu_dan}
                    fullWidth
                    variant="outlined"
                    size="small"
                    sx={{ mb: 2 }}
                  />
                </Grid>
              )}
            </Grid>
          </Grid>
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Button onClick={handleClose} color="primary" variant="outlined">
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
      <DialogFindTableCuDan
        open={dialogFindCuDan.state}
        openForm={closeFindDialog}
        onlyChoose={false}
        setValue={useCallback(
          (itemCuDan: responseCuDan, type: 'add' | 'reduce') =>
            type == 'add'
              ? (setCuDan((prev) => [...prev, itemCuDan]),
                setFormData(prev => ({ ...prev, ma_cu_dan: itemCuDan.ma_cu_dan })))
              : setCuDan((prev) => prev.filter((value) => value.id != itemCuDan.id)),
          []
        )}
        item={cuDan}
      />
    </Dialog>
  );
}
