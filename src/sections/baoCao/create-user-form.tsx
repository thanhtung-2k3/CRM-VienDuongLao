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

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateTaiKhoanForm({ open, handleClose, reload = () => {} }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createTaiKhoan>(taiKhoanModel.create);

  const clearData = () => {
    setFormData(taiKhoanModel.create);
  };

  const handleChange_CuDan = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={(e) => handleCreate(e)}>
        <DialogTitle>
          <Typography variant="h5">Thêm cư dân</Typography>
        </DialogTitle>

        <DialogContent dividers>
          {loading && <Progress />}
          {!loading && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={12}>
                <Box sx={{ width: '100%' }}>
                  <Step1
                    handleChange={handleChange_CuDan}
                    formData={formData}
                    setFormData={()=>{}}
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
  );
}
