import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from '@mui/material';
import { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import type { createCuDan } from '../../models/cudan.model';

import Progress from '../../components/customs/progress/progress';
import { cuDanModel } from '../../models/cudan.model';
import Step1 from './stepCreate/step1';
import { cuDanApi } from '../../apis/cuDan.api';
import { toastMessage } from '../../components/customs/toast/toast';
import { convert_FormData, toTitleCase } from '../../utils/form_data';
import { fGetAge } from '../../utils/format-time';
import IDCardFormButtons from './stepCreate/camera/uploadAndScan';
import DialogFindTableNguoiThan from '../../components/customs/form/dialogFindTableNguoiThan';
import { type responseNguoiThan } from '../../models/nguoithan.model';
import { Icon } from '@iconify/react/dist/iconify.js';
import { SvgColor } from '../../components/svg-color';
import { cuDanCreateValidate } from '../../utils/validate_form/cuDan.validate';
import { toast } from 'react-toastify';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateUserForm({ open, handleClose, reload = () => {} }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan[]>([]);
  const [formData_cuDan, setFormData_cuDan] = useState<createCuDan>(cuDanModel.create);
  const defaultImage = 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png';
  // eslint-disable-next-line arrow-body-style
  const previewUrl = useMemo(() => {
    if (!formData_cuDan.anh_chan_dung) return defaultImage;
    try {
      return URL.createObjectURL(formData_cuDan.anh_chan_dung as Blob);
    } catch (e) {
      return defaultImage;
    }
  }, [formData_cuDan.anh_chan_dung]);

  useEffect(() => {
    function cleanup() {
      if (formData_cuDan.anh_chan_dung) {
        try {
          URL.revokeObjectURL(previewUrl);
        } catch (e) {
          // ignore
        }
      }
    }

    return cleanup;
  }, [formData_cuDan.anh_chan_dung, previewUrl]);
  const [isProcessingId, setIsProcessingId] = useState(false);
  const [dialogFindNguoiThan, setDialogFindNguoiThan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });

  const clearData = () => {
    setFormData_cuDan(cuDanModel.create);
  };

  const handleChange_CuDan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_cuDan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData_cuDan((prev) => ({ ...prev, anh_chan_dung: e.target.files![0] }));
    }
  }, []);

  const handleRemoveNguoiThan = useCallback((id: string) => {
    setNguoiThan((prev) => prev.filter((v) => v.id != id));
  }, []);

  const closeDialogFind = useCallback(
    () => setDialogFindNguoiThan({ state: false, itemName: '', idItem: '' }),
    []
  );

  const setValueCb = useCallback((item: responseNguoiThan, type: 'add' | 'reduce') => {
    if (type == 'add') setNguoiThan((prev) => [...prev, item]);
    else setNguoiThan((prev) => prev.filter((v) => v.id != item.id));
  }, []);

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = cuDanCreateValidate(formData_cuDan);
    if (errors.state) {
      const listKey = Object.keys(errors);
      toast(errors[listKey[1]], { type: 'error' });
      return;
    }

    const danhSachNguoiThan = () => nguoiThan.map((value) => value.ma_nguoi_than);
    let dataBody: FormData | { [key: string]: any };
    if (!formData_cuDan.anh_chan_dung) {
      dataBody = {
        ...formData_cuDan,
        tuoi: fGetAge(formData_cuDan.ngay_sinh != null ? formData_cuDan.ngay_sinh : '') || 0,
        ma_nguoi_than: danhSachNguoiThan(),
      };
    } else {
      dataBody = convert_FormData({
        ...formData_cuDan,
        ho_va_ten: toTitleCase(formData_cuDan.ho_va_ten),
        tuoi: fGetAge(formData_cuDan.ngay_sinh != null ? formData_cuDan.ngay_sinh : '') || 0,
      });
    }

    setLoading(true);
    cuDanApi
      .create({ data: dataBody, type: !formData_cuDan.anh_chan_dung ? 'json' : 'file' })
      .then((res) => {
        if (res.success) {
          toastMessage({ type: 'success', message: res.message });
          reload()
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
          <Typography sx={{fontSize:19, fontWeight:600}}>Thêm thông tin cư dân</Typography>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid>
              {!isProcessingId && (
                <IDCardFormButtons
                  setFormData_cuDan={setFormData_cuDan}
                  formData_cuDan={formData_cuDan}
                  setIsProcessingId={setIsProcessingId}
                  isProcessingId={isProcessingId}
                />
              )}
              {isProcessingId && (
                <Box
                  sx={{
                    display: 'flex',
                    justifyItems: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '50px',
                    width: '100%',
                  }}
                >
                  <CircularProgress />
                </Box>
              )}
            </Grid>
            <Grid size={4}>
              <div style={{ marginTop: '5%', textAlign: 'center' }}>
                <img
                  src={previewUrl}
                  alt="create user"
                  style={{ width: '150px', height: '150px', borderRadius: '50%' }}
                />
              </div>
              <Grid size={12} marginTop={2}>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{
                    flexGrow: 1,
                    padding: '6px 8px',
                    borderColor: 'divider',
                    color: 'primary.main',
                  }}
                >
                  {formData_cuDan.anh_chan_dung == null ? 'Tải hình lên ' : 'Đổi hình'}
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  style={{ display: 'none' }}
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </Grid>
            </Grid>
            <Grid size={8}>
              <Box sx={{ width: '100%' }}>
                <Step1
                  handleChange_CuDan={handleChange_CuDan}
                  formData_cuDan={formData_cuDan}
                  setFormData_cuDan={setFormData_cuDan}
                  loading={loading}
                />
              </Box>
              <Box
                display="flex"
                gap={1}
                flexWrap="wrap"
                alignItems="start"
                minHeight={70}
                bgcolor="#f9fafb"
              >
                <Button
                  sx={{
                    alignItems: 'center',
                    fontSize: '13px',
                    padding: '2px 10px',
                    borderRadius: 50,
                  }}
                  onClick={() => {
                    setDialogFindNguoiThan({ state: true, itemName: '', idItem: '' });
                  }}
                  color="primary"
                  variant="outlined"
                >
                  Chọn người thân
                </Button>
                {nguoiThan.map((value) => (
                  <Box
                    key={value.id}
                    display="flex"
                    gap={1}
                    sx={{
                      alignItems: 'center',
                      fontSize: '13px',
                      padding: '2px 10px',
                      backgroundColor: '#f9ede3',
                      color: '#f97417',
                    }}
                    border="#f97417"
                    borderRadius={50}
                  >
                    {value.ho_va_ten}
                    <SvgColor
                      onClick={() => handleRemoveNguoiThan(value.id)}
                      sx={{ height: '15px', width: '15px', cursor: 'pointer' }}
                      src="/assets/icons/navbar/ic-close.svg"
                    />
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              handleClose();
              clearData();
            }}
            color="error"
            variant="outlined"
            disabled={loading}
          >
            Hủy
          </Button>
          <Button type="submit" disabled={loading} color="primary" variant={loading ?'outlined':'contained'} startIcon={loading && <CircularProgress size={20} color='info'/> }>
            Tạo
          </Button>
        </DialogActions>
      </Box>
      <DialogFindTableNguoiThan
        open={dialogFindNguoiThan.state}
        openForm={closeDialogFind}
        setValue={setValueCb}
        item={nguoiThan}
      />
    </Dialog>
  );
}
