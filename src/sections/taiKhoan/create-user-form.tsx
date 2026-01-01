import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import Progress from '../../components/customs/progress/progress';
import Step1 from './stepCreate/step1';
import { toastMessage } from '../../components/customs/toast/toast';
import { type createTaiKhoan, taiKhoanModel } from '../../models/taiKhoan.model';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import DialogTableCuDan from '../../components/customs/form/dialogTableCudan';
import DialogFindTableCuDan from '../../components/customs/form/dialogFindTableCuDan';
import { responseCuDan } from '../../models/cudan.model';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateTaiKhoanForm({ open, handleClose, reload = () => {} }: Props) {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createTaiKhoan>(taiKhoanModel.create);
  const [cuDan, setCuDan] = useState<responseCuDan[]>([]);
  const [dialogFindNguoiThan, setDialogFindNguoiThan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });

  const clearData = () => {
    setFormData(taiKhoanModel.create);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if(cuDan.length == 0){
      toastMessage({ type: 'error', message: 'Vui lòng chọn cư dân để tạo tài khoản' });
      setLoading(false);
      return;
    }

    taiKhoanApi
      .create({...formData, ma_cu_dan: cuDan[0].id})
      .then((res) => {
        if (res.success) {
          toastMessage({ type: 'success', message: res.message });
          handleClose();
          clearData();
        } else {
          toastMessage({ type: 'error', message: res.message });
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(()=>{
    setCuDan([])
  },[formData.role])

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <Box component="form" onSubmit={(e) => handleCreate(e)}>
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h5">Thêm tài khoản</Typography>
              {formData.role === 'User' && (
              <Button
                sx={{ marginRight: '5px' }}
                onClick={() =>
                  setDialogFindNguoiThan({
                    state: true,
                    itemName: 'Cư dân',
                    idItem: '',
                  })
                }
                color="primary"
                variant="outlined"
                disabled={loading}
              >
                Xem người thân
              </Button>)}
            </Box>
          </DialogTitle>

          <DialogContent dividers>
            {loading && <Progress />}
            {!loading && (
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid size={12}>
                  <Box sx={{ width: '100%' }}>
                    <Step1
                      handleChange={handleChange}
                      formData={formData}
                      setFormData={setFormData}
                      cuDan={cuDan}
                    />
                  </Box>
                </Grid>
              </Grid>
            )}
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                handleClose();
                clearData();
              }}
              color="inherit"
            >
              Hủy
            </Button>
            <Button type="submit" color="inherit">
              Tạo
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
      <DialogFindTableCuDan
        open={dialogFindNguoiThan.state}
        openForm={() => setDialogFindNguoiThan({ state: false, itemName: '', idItem: '' })}
        setValue={(item: responseCuDan, type: 'add' | 'reduce') =>
          type == 'add'
            ? setCuDan([...cuDan, item])
            : setCuDan(cuDan.filter((value) => value.id != item.id))
        }
        item={cuDan}
      />
    </>
  );
}
