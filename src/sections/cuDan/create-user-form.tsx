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
import type { createCuDan } from '../../models/cudan.model';

import Progress from '../../components/customs/progress/progress';
import { cuDanModel } from '../../models/cudan.model';
import Step1 from './stepCreate/step1';
import { cuDanApi } from '../../apis/cuDan.api';
import { toastMessage } from '../../components/customs/toast/toast';
import { convert_FormData, toTitleCase } from '../../utils/form_data';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateUserForm({ open, handleClose, reload = () => {} }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData_cuDan, setFormData_cuDan] = useState<createCuDan>(cuDanModel.create);
  const defaultImage = 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png';

  const clearData = () => {
    setFormData_cuDan(cuDanModel.create);
    // setFormData_nguoiThan(nguoiThanModel.create);
  };

  const handleChange_CuDan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_cuDan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    let dataBody: FormData | { [key: string]: any };

    if (!formData_cuDan.anh_chan_dung) {
      dataBody = formData_cuDan;
    } else {
      dataBody = convert_FormData({
        ...formData_cuDan,
        ho_va_ten: toTitleCase(formData_cuDan.ho_va_ten),
      });
    }

    cuDanApi
      .create({ data: dataBody, type: !formData_cuDan.anh_chan_dung ? 'json' : 'file' })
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
              <Grid size={4}>
                <div className="content" style={{ marginTop: '20px', textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom>
                    Cư dân mới
                  </Typography>
                </div>
                <div style={{ marginTop: '5%', textAlign: 'center' }}>
                  <img
                    src={
                      formData_cuDan.anh_chan_dung
                        ? URL.createObjectURL(formData_cuDan.anh_chan_dung)
                        : defaultImage
                    }
                    alt="create user"
                    style={{ width: '150px', height: '150px', borderRadius: '50%' }}
                  />
                </div>
                <Grid size={12} marginTop={2}>
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                      flexGrow: 1,
                      padding: '12px 16px',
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
                    onChange={(e) => {
                      if (e.target.files) {
                        setFormData_cuDan({ ...formData_cuDan, anh_chan_dung: e.target.files[0] });
                      }
                    }}
                  />
                </Grid>
              </Grid>
              <Grid size={8}>
                <Box sx={{ width: '100%' }}>
                  <Step1
                    handleChange_CuDan={handleChange_CuDan}
                    formData_cuDan={formData_cuDan}
                    setFormData_cuDan={setFormData_cuDan}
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
