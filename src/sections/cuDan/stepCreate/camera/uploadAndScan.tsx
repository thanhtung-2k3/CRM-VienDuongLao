import { Box, Button, Typography, Paper, CircularProgress } from '@mui/material';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import UploadIcon from '@mui/icons-material/Upload';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import { useRef, useState } from 'react';
import CameraDialog, { useCamera } from './popupCamera';
import type { createCuDan } from '../../../../models/cudan.model';
import { extractIdentityFromImage } from '../../../../service/aiScan';

const IDCardFormButtons = ({
  setFormData_cuDan,
  formData_cuDan,
  setIsProcessingId,
  isProcessingId
}: {
  setFormData_cuDan: React.Dispatch<React.SetStateAction<createCuDan>>;
  formData_cuDan: createCuDan;
  setIsProcessingId: React.Dispatch<React.SetStateAction<boolean>>;
  isProcessingId: boolean;
}) => {
  const { videoRef, stream, error, openCamera, closeCamera } = useCamera();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  // const [isProcessingId, setIsProcessingId] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => {
      openCamera();
    }, 100);
  };

  const handleClose = () => {
    closeCamera();
    setOpen(false);
  };

  const processIdImage = async (base64Data: string) => {
    setIsProcessingId(true);
    try {
      // Remove data url prefix if present for the API call
      const cleanBase64 = base64Data.replace(/^data:image\/(png|jpg|jpeg);base64,/, '');
      const data = await extractIdentityFromImage(cleanBase64);

      if (data) {
        setFormData_cuDan((prev) => ({
          ...prev,
          ho_va_ten: data.ho_va_ten || prev.ho_va_ten,
          cccd: data.cccd || prev.cccd,
          ngay_sinh: data.ngay_sinh || prev.ngay_sinh,
          dia_chi: data.dia_chi || prev.dia_chi,
          gioi_tinh: (data.gioi_tinh as 'nu' | 'nam') || prev.gioi_tinh,
        }));
      } else {
        alert('Could not extract information. Please try again or enter manually.');
      }
    } catch (err) {
      console.error(err);
      alert('Error processing ID card.');
    } finally {
      setIsProcessingId(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        processIdImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 1 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: 2,
        }}
      >
        <AutorenewIcon color="action" sx={{ marginRight: 1 }} />
        <Typography variant="body1" color="text.primary">
          Đọc thông tin từ CCCD/CMND
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          width: '100%',
        }}
      >
        <Button
          variant="outlined"
          component="label"
          onClick={() => fileInputRef.current?.click()}
          startIcon={<UploadIcon />}
          sx={{
            flexGrow: 1,
            padding: '12px 16px',
            borderColor: 'divider',
            color: 'primary.main',
          }}
        >
          Tải lên ảnh
        </Button>

        <input
          type="file"
          accept="image/*"
          className="hidden"
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleFileUpload}
        />

        <Button
          variant="contained"
          startIcon={<CameraAltIcon />}
          onClick={stream ? closeCamera : handleOpen}
          sx={{
            flexGrow: 1,
            padding: '12px 16px',
            backgroundColor: 'primary.main',
            color: 'white',
          }}
        >
          Quét bằng camera
        </Button>
      </Box>

      {isProcessingId && (
        <Box sx={{ display: 'flex' }}>
          <CircularProgress />
        </Box>
      )}
      {!isProcessingId && (
        <CameraDialog
          setOpen={setOpen}
          open={open}
          videoRef={videoRef}
          error={error}
          stream={stream}
          openCamera={openCamera}
          setFormData_cuDan={setFormData_cuDan}
          formData_cuDan={formData_cuDan}
          handleOpen={handleOpen}
          handleClose={handleClose}
        />
      )}
    </Paper>
  );
};

export default IDCardFormButtons;
