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
import { useEffect, useState, useCallback } from 'react';
import Progress from '../../components/customs/progress/progress';
import Step1 from './stepCreate/step1';
import { toastMessage } from '../../components/customs/toast/toast';
import { type createTaiKhoan, taiKhoanModel } from '../../models/taiKhoan.model';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import DialogFindTableCuDan from '../../components/customs/form/dialogFindTableCuDan';
import { type responseCuDan } from '../../models/cudan.model';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateTaiKhoanForm({ open, handleClose, reload = () => {} }: Props) {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createTaiKhoan>(taiKhoanModel.create);
  const [cuDan, setCuDan] = useState<responseCuDan[]>([]);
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

  const clearData = useCallback(() => {
    setFormData(taiKhoanModel.create);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }, []);

  const handleCreate = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setLoading(true);

      if (cuDan.length == 0 && formData.role == 'User') {
        toastMessage({ type: 'error', message: 'Vui lòng chọn cư dân để tạo tài khoản' });
        setLoading(false);
        return;
      }

      taiKhoanApi
        .create({ ...formData, ma_cu_dan: cuDan.length > 0 ? cuDan[0].id : '' })
        .then((res) => {
          if (res.success) {
            toastMessage({ type: 'success', message: res.message });
            reload();
            handleClose();
            clearData();
          } else {
            toastMessage({ type: 'error', message: res.message });
          }
        })
        .finally(() => setLoading(false));
    },
    [cuDan, formData, handleClose, clearData]
  );

  useEffect(() => {
    setCuDan([]);
  }, [formData.role]);

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <Box component="form" onSubmit={handleCreate}>
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h5">Thêm tài khoản</Typography>
              {formData.role === 'User' && (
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
              onClick={useCallback(() => {
                handleClose();
                clearData();
              }, [handleClose, clearData])}
              color="error"
              variant='outlined'
            >
              Hủy
            </Button>
            <Button type="submit" color="primary" variant='contained'>
              Tạo
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <DialogFindTableCuDan
        open={dialogFindCuDan.state}
        openForm={closeFindDialog}
        onlyChoose={false}
        setValue={useCallback(
          (item: responseCuDan, type: 'add' | 'reduce') =>
            type == 'add'
              ? setCuDan((prev) => [...prev, item])
              : setCuDan((prev) => prev.filter((value) => value.id != item.id)),
          []
        )}
        item={cuDan}
      />
    </>
  );
}
