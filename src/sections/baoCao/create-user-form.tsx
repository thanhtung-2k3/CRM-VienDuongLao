import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useCallback, useRef, useState } from 'react';
import Progress from '../../components/customs/progress/progress';
import { baoCaonModel, type createBaoCao, statusBaoCao } from '../../models/baocao.model';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import DialogFindTableCuDan from '../../components/customs/form/dialogFindTableCuDan';
import { type responseCuDan } from '../../models/cudan.model';
import { baoCaoApi } from '../../apis/baoCao.api';
import { convert_FormData } from '../../utils/form_data';
import { toastMessage } from '../../components/customs/toast/toast';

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

   const [dialogFindCuDan, setDialogFindCuDan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });
  const openFindDialog = useCallback(
    () => setDialogFindCuDan({ state: true, itemName: 'Cư dân', idItem: '' }),
    []
  );
  const closeFindDialog = useCallback(
    () => setDialogFindCuDan({ state: false, itemName: '', idItem: '' }),
    []
  );
 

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

  const handleCreate = () => {
    setLoading(true);
    const formDataCovert = convert_FormData({ ...formData, ma_cu_dan: cuDan[0].ma_cu_dan });
    if (formData.anh_bao_cao && formData.anh_bao_cao?.length > 1) {
      formDataCovert.delete('anh_bao_cao');
      formData.anh_bao_cao.map((value) => formDataCovert.append('anh_bao_cao[]', value));
    }
    baoCaoApi
      .create({ body: formDataCovert, multi: 'file' })
      .then((res) => {
        if (res.success) {
          toastMessage({ message: res.message, type: 'success' });
          handleClose();
          clearData();
          reload();
        } else {
          toastMessage({ message: res.message, type: 'error' });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };


  const handleButtonClick = () => {
    if (fileInputRef.current != null) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles);
      setFormData((prev) => ({
        ...prev,
        anh_bao_cao: prev.anh_bao_cao ? [...Array.from(prev.anh_bao_cao), ...newFiles] : newFiles,
      }));
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => {
      const currentFiles = Array.from(prev.anh_bao_cao || []);
      const updatedFiles = currentFiles.filter((_, i) => i !== index);
      return { ...prev, anh_bao_cao: updatedFiles };
    });
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        clearData();
        handleClose();
      }}
      maxWidth="sm"
      fullWidth
    >
      <form onSubmit={handleCreate}>
        <DialogContent dividers>
          {loading && <Progress />}
          {!loading && (
            <Dialog
              open={open}
              onClose={() => {
                openForm(false, baoCaonModel.create);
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

              <DialogContent>
                <DialogContentText id="delete-dialog-description">
                  <Grid container spacing={2}>
                    <Grid size={6}>
                      <Button
                        sx={{ marginRight: '5px' }} 
                        onClick={openFindDialog}
                        color="primary"
                        variant={cuDan.length == 0 ?"contained":"outlined"}
                        disabled={loading}
                        fullWidth
                      >
                        Cư dân
                      </Button>
                    </Grid>
                    <Grid size={6}>
                      <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                      />

                      <Button
                        variant="contained"
                        fullWidth
                        onClick={handleButtonClick}
                        disabled={cuDan.length == 0}
                      >
                        Tải ảnh lên
                      </Button>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <TextField
                        required
                        label="Tên cư dân"
                        name="ten_cu_dan"
                        value={cuDan[0]?.ho_va_ten || ''}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                        disabled
                        size="small"
                        sx={{ mb: 2 }}
                      />
                    </Grid>

                    <Grid size={{ xs: 6, md: 4 }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          disabled={cuDan.length == 0}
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
                          label="Ngày chụp"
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

                    <Grid size={{ xs: 6, md: 4 }}>
                      <FormControl fullWidth sx={{}}>
                        <InputLabel id="role-select-label"> Loại báo cáo</InputLabel>
                        <Select
                          disabled={cuDan.length == 0}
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
                        disabled={cuDan.length == 0}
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

                    <Stack sx={{ width: '100%' }} gap={1}>
                      {formData.anh_bao_cao &&
                        Array.from(formData.anh_bao_cao).map((file: any, index: number) => (
                          <ItemImage
                            key={index}
                            file={file}
                            onDelete={() => handleRemoveImage(index)}
                          />
                        ))}
                    </Stack>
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
                <Button onClick={handleCreate} color="primary" variant="contained">
                  Tạo
                </Button>
              </DialogActions>
            </Dialog>
          )}
        </DialogContent>
      </form>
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

const ItemImage = ({ file, onDelete }: { file: File; onDelete: () => void }) => {
  const previewUrl = URL.createObjectURL(file);
  const fileSize = (file.size / (1024 * 1024)).toFixed(2); // Đổi sang MB
  const uploadDate = dayjs().format('MMM D, YYYY [at] h:mm');
  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        maxWidth: 600,
        gap: 2,
      }}
    >
      <Avatar
        variant="rounded"
        src={previewUrl}
        sx={{ width: 48, height: 48, borderRadius: '4px' }}
      />

      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#1a1a1a', lineHeight: 1.2 }}>
          TN6.jpg
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575', marginTop: '4px' }}>
          {uploadDate} - {fileSize}
        </Typography>
      </Box>

      <Stack direction="row" spacing={1}>
        <IconButton size="small" sx={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <EditOutlinedIcon fontSize="small" />
        </IconButton>

        <IconButton size="small" sx={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <FileDownloadOutlinedIcon fontSize="small" />
        </IconButton>

        <IconButton
          size="small"
          sx={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}
          onClick={onDelete}
        >
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Paper>
  );
};
