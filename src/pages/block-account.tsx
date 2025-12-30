import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Paper, 
  Container, 
  Stack 
} from '@mui/material';
import { 
  LockOutline as LockIcon, 
  ArrowBack as ArrowBackIcon, 
  HeadsetMic as SupportIcon 
} from '@mui/icons-material';
import { useRouter } from '../routes/hooks';

const AccountBlocked = () => {
  const navigate = useRouter();
  const handleBackToLogin = (): void => {
    navigate.replace('/sign-in'); 
  };

  return (
    <Box
      component="main"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#F4F6F8', 
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 8 },
            textAlign: 'center',
            borderRadius: 4,
            boxShadow: '0px 12px 24px rgba(0, 0, 0, 0.05)',
            border: '1px solid rgba(145, 158, 171, 0.2)',
          }}
        >

          <Box
            sx={{
              width: 100,
              height: 100,
              bgcolor: '#FFF5F5',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
            }}
          >
            <LockIcon sx={{ fontSize: 50, color: '#FF4842' }} />
          </Box>

          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, color: '#212B36' }}>
            Tài khoản đã bị khóa
          </Typography>

          <Typography sx={{ color: '#637381', mb: 4 }}>
            Rất tiếc, quyền truy cập của bạn đã bị tạm dừng. 
            Vui lòng liên hệ với quản trị viên hệ thống để kiểm tra lý do và yêu cầu mở khóa.
          </Typography>

          <Stack spacing={2}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<ArrowBackIcon />}
              onClick={handleBackToLogin}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                backgroundColor: '#1890FF', 
                '&:hover': {
                  backgroundColor: '#096DD9',
                },
              }}
            >
              Quay lại Đăng nhập
            </Button>

            <Button
              variant="outlined"
              size="large"
              fullWidth
              startIcon={<SupportIcon />}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                color: '#212B36',
                borderColor: 'rgba(145, 158, 171, 0.32)',
                '&:hover': {
                  backgroundColor: 'rgba(145, 158, 171, 0.08)',
                  borderColor: '#212B36',
                },
              }}
            >
              Liên hệ hỗ trợ
            </Button>
          </Stack>
        </Paper>

        <Typography 
          variant="body2" 
          sx={{ mt: 4, textAlign: 'center', color: '#919EAB' }}
        >
          © 2025 Thai Nguyen Enterprise. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default AccountBlocked;