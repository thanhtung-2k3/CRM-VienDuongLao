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
import { useRef, useState } from 'react';
import Progress from '../../components/customs/progress/progress';
import Step1 from './stepCreate/step1';
import { toastMessage } from '../../components/customs/toast/toast';
import { type createTaiKhoan, taiKhoanModel } from '../../models/taiKhoan.model';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import DialogTableCuDan from '../../components/customs/form/dialogTableCudan';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateTaiKhoanForm({ open, handleClose, reload = () => {} }: Props) {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createTaiKhoan>(taiKhoanModel.create);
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
    
    taiKhoanApi
      .create(formData)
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

  return (
    <>
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={(e) => handleCreate(e)}>
        <DialogTitle>
          <Typography variant="h5">Thêm tài khoản</Typography>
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
    {/* <DialogTableCuDan
      item={formData.cuDan || []}
      open={formData.openDialogCuDan || false}
      openForm={(open, item) => {
        setFormData({
          ...formData,
          openDialogCuDan: open,
        });
      }}
    /> */}
    </>
  );
}
