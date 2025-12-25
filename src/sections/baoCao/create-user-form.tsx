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
  Typography,
} from '@mui/material';
import { useRef, useState } from 'react';
import Progress from '../../components/customs/progress/progress';
import { baoCaonModel, type createBaoCao, statusBaoCao } from '../../models/baocao.model';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateBaoCaoForm({ open, handleClose, reload = () => {} }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createBaoCao>(baoCaonModel.create);

  const clearData = () => {
    setFormData(baoCaonModel.create);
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

    // taiKhoanApi
    //   .create(formData)
    //   .then((res) => {
    //     if (res.success) {
    //       toastMessage({ type: 'success', message: res.message });
    //       handleClose();
    //       clearData();
    //     } else {
    //       toastMessage({ type: 'error', message: res.message });
    //     }
    //   })
    //   .finally(() => setLoading(false));
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={(e) => handleCreate(e)}>
        <DialogTitle>
          <Typography variant="h5">Thêm báo cáo</Typography>
        </DialogTitle>

        <DialogContent dividers>
          {loading && <Progress />}
          {!loading && (
            <Dialog
              open={open}
              onClose={() => {
                // openForm(false, baoCaonModel.init);
              }}
              aria-labelledby="delete-dialog-title"
              aria-describedby="delete-dialog-description"
            >
              <DialogTitle
                id="delete-dialog-title"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  justifyContent: 'space-between',
                }}
              >
                <h4>Tạo báo cáo</h4>
              </DialogTitle>
              <DialogContent style={{ overflow: 'hidden' }}>
                <DialogContentText id="delete-dialog-description">
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid size={6}>
                        <TextField
                          required
                          label="Tên cư dân"
                          name="ten_cu_dan"
                          value={formData.ten_cu_dan}
                          onChange={handleChange}
                          fullWidth
                          variant="outlined"
                          // disabled={!editState}
                          size="small"
                          sx={{ mb: 2 }}
                        />
                      </Grid>

                      <Grid size={6}>
                        <TextField
                          // label="Ngày báo cáo"
                          name="ngay_chup_bao_cao"
                          value={formData.ngay_chup_bao_cao}
                          onChange={handleChange}
                          fullWidth
                          type="date"
                          variant="outlined"
                          // disabled={!editState}
                          size="small"
                          sx={{ mb: 2 }}
                        />
                      </Grid>

                      <Grid size={6}>
                        <FormControl fullWidth sx={{}}>
                          <InputLabel id="role-select-label"> Loại báo cáo</InputLabel>
                          <Select
                            variant="outlined"
                            size="small"
                            required
                            labelId="role-select-label"
                            id="gioi_tinh-select"
                            name="loai_bao_cao"
                            value={formData.loai_bao_cao}
                            defaultValue="Hằng ngày"
                            // disabled={!editState}
                            label="Loại báo cáo"
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                loai_bao_cao: e.target.value as
                                  | 'Hằng ngày'
                                  | 'Hằng tuần'
                                  | 'Hằng tháng',
                              });
                            }}
                          >
                            {statusBaoCao.map((value, i) => (
                              <MenuItem key={value + i} value={value}>
                                {value}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={12}>
                        <TextField
                          label="Tình trạng sức khỏe"
                          name="tinh_trang_suc_khoe"
                          value={formData.tinh_trang_suc_khoe}
                          onChange={handleChange}
                          fullWidth
                          
                          variant="outlined"
                          rows={3}
                          multiline
                          size="small"
                          sx={{ mb: 2 }}
                        />
                      </Grid>
                      <Grid size={12}>
                        d
                      </Grid>
                    </Grid>
                  </Grid>
                </DialogContentText>
              </DialogContent>
              <DialogActions sx={{ padding: 2 }}>
                <Button
                  onClick={() => {
                    handleClose();
                    clearData();
                  }}
                  color="primary"
                  variant="outlined"
                >
                  Đóng
                </Button>
                {/* 
        {editState && (
          <Button
            onClick={() => {
              //   submitUpdate();
            }}
            color="primary"
            variant="outlined"
            disabled={!editState && Object.keys(formData).length != 0}
          >
            Xác nhận
          </Button>
        )} */}
              </DialogActions>
            </Dialog>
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
