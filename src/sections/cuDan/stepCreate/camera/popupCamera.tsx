import React, { useRef, useState, useEffect } from 'react';
import {
  Button,
  Box,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { extractIdentityFromImage } from '../../../../service/aiScan';
import type { createCuDan } from '../../../../models/cudan.model';

export const useCamera = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const openCamera = async () => {
    setError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Trình duyệt không hỗ trợ truy cập camera.');
      return;
    }

    try {
      const mediaStream: MediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
    } catch (err: any) {
      setError('Không thể truy cập camera. Vui lòng cấp quyền.');
      console.error(err);
    }
  };

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const captureImage = (): string | null => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/png');
      }
    }
    return null;
  };

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch((e) => console.error('Lỗi khi play video:', e));
    }
    return closeCamera;
  }, [stream]);

  return { videoRef, canvasRef, stream, error, openCamera, closeCamera, captureImage };
};

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  stream: MediaStream | null;
  error: string | null;
  openCamera: () => Promise<void>;
  handleClose: () => void;
  handleOpen: () => void;
  setFormData_cuDan: React.Dispatch<React.SetStateAction<createCuDan>>;
  formData_cuDan: createCuDan;
};

const CameraDialog = ({
  open,
  videoRef,
  stream,
  error,
  handleOpen,
  handleClose,
  setFormData_cuDan,
  formData_cuDan,
}: Props) => {
  const [isProcessingId, setIsProcessingId] = useState(false);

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
          gioi_tinh: (data.gioi_tinh as 'Nam' | 'Nữ' | 'Khác') || prev.gioi_tinh,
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

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const base64Image = canvas.toDataURL('image/jpeg');
        handleClose();
        processIdImage(base64Image);
      }
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Scan Tài liệu
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
          {error && (
            <Alert severity="error" sx={{ width: '100%' }}>
              {error}
            </Alert>
          )}

          {stream && (
            <Box
              sx={{
                border: '1px solid grey',
                borderRadius: 1,
                overflow: 'hidden',
                width: '100%',
                aspectRatio: '4 / 3',
              }}
            >
              <video ref={videoRef} style={{ width: '100%', display: 'block' }} playsInline muted />

            </Box>
          )}
          <button onClick={captureImage}>chuphinh</button>

          {!stream && !error && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '200px',
              }}
            >
              <CircularProgress />
            </Box>
          )}
        </Box>
      </DialogContent>
    
      <DialogActions>{stream && <Button onClick={handleClose}>Đóng</Button>}</DialogActions>
    </Dialog>
  );
};

export default CameraDialog;
