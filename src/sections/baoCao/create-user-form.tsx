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
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { useCallback, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Progress from '../../components/customs/progress/progress';
import { baoCaonModel, type createBaoCao, statusBaoCao } from '../../models/baocao.model';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import DialogFindTableCuDan from '../../components/customs/form/dialogFindTableCuDan';
import { responseCuDan } from '../../models/cudan.model';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
  openForm?: (open: boolean, data: createBaoCao) => void;
};

export default function CreateBaoCaoForm({
  open,
  handleClose,
  reload = () => {},
  openForm = () => {},
}: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<createBaoCao>(baoCaonModel.create);
  const [cuDan, setCuDan] = useState<responseCuDan[]>([]);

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
    setLoading(false);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    console.log(acceptedFiles);
  }, []);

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

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/pdf': ['.pdf'],
      'application/vnd.ms-excel': ['.xls', '.xlsx'],
    },
    maxSize: 5242880, // 5MB
  });

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={(e) => handleCreate(e)}>
        <DialogTitle>
          <Typography variant="h5">Thêm báo cáo</Typography>
          
        </DialogTitle>

        <DialogContent dividers sx={{ minHeight: 900, position: 'relative' }}>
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
                <Button
                  sx={{ marginRight: '5px' }}
                  onClick={openFindDialog}
                  color="primary"
                  variant="outlined"
                  disabled={loading}
                >
                  Cư dân
                </Button>
              </DialogTitle>
              
              <DialogContent>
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
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            slotProps={{
                              textField: {
                                size: 'small',
                                sx: {
                                  '& .MuiInputBase-root': {
                                    height: '40px',
                                  },
                                  '& .MuiInputLabel-root': {
                                    lineHeight: '1.43em',
                                  },
                                },
                              },
                            }}
                            label="Ngày sinh"
                            format="DD-MM-YYYY"
                            value={
                              formData.ngay_chup_bao_cao ? dayjs(formData.ngay_chup_bao_cao) : null
                            }
                            onChange={(newvalue) => {
                              setFormData({
                                ...formData,
                                ngay_chup_bao_cao:
                                  newvalue != null ? newvalue.format('YYYY-MM-DD') : null,
                              });
                            }}
                          />
                        </LocalizationProvider>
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
                        <Paper
                          variant="outlined"
                          {...getRootProps()}
                          sx={{
                            width: '100%',
                            height: 200,
                            p: 5,
                            borderStyle: 'dashed',
                            borderWidth: 2,
                            borderColor: isDragActive ? 'primary.main' : '#e0e0e0',
                            borderRadius: 4,
                            backgroundColor: isDragActive ? '#f0f7ff' : '#ffffff',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease-in-out',
                            '&:hover': {
                              borderColor: 'primary.main',
                              backgroundColor: '#fafafa',
                            },
                          }}
                        >
                          <input {...getInputProps()} />
                          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
                            <img
                              src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
                              alt="csv"
                              style={{ width: 40, height: 'auto' }}
                            />
                          </Box>

                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, mb: 1, color: '#2d3436' }}
                          >
                            Drag CSV here to import product information
                          </Typography>

                          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                            or click to browse, up to (5 MB max)
                          </Typography>
                        </Paper>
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
      <DialogFindTableCuDan
        open={dialogFindCuDan.state}
        openForm={closeFindDialog}
        setValue={useCallback(
          (item: responseCuDan, type: 'add' | 'reduce') =>
            type == 'add'
              ? setCuDan((prev) => [...prev, item])
              : setCuDan((prev) => prev.filter((value) => value.id != item.id)),
          []
        )}
        item={cuDan}
      />
    </Dialog>
  );
}
