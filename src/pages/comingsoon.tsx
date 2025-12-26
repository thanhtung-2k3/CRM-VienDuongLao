import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Stack, 
  IconButton 
} from '@mui/material';
import { Facebook, Instagram, Twitter, LinkedIn } from '@mui/icons-material';

const ComingSoon = () => {
  // Logic đếm ngược (ví dụ 30 ngày tới)
  const [timeLeft, setTimeLeft] = useState({
    days: 30, hours: 0, minutes: 0, seconds: 0
  });

  // Giao diện ô đếm ngược
  const TimerBox = ({ value, label }: {value:number, label:string}) => (
    <Box sx={{ textAlign: 'center', minWidth: '80px' }}>
      <Typography variant="h3" fontWeight="bold" color="primary">
        {value.toString().padStart(2, '0')}
      </Typography>
      <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
        {label}
      </Typography>
    </Box>
  );

  return (
    <Box 
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', // Màu nền nhẹ nhàng
        textAlign: 'center',
        py: 5
      }}
    >
      <Container maxWidth="md">
        {/* Logo hoặc Tên Thương Hiệu */}
        <Typography variant="h6" fontWeight="800" sx={{ mb: 4, letterSpacing: 2 }}>
          BRANDNAME
        </Typography>

        {/* Tiêu đề chính */}
        <Typography variant="h2" component="h1" fontWeight="900" gutterBottom sx={{ color: '#1a237e' }}>
          Coming Soon
        </Typography>
        
        <Typography variant="h6" color="textSecondary" sx={{ mb: 6, maxWidth: '600px', mx: 'auto' }}>
          Chúng tôi đang nỗ lực hoàn thiện trải nghiệm tuyệt vời nhất cho bạn. 
          Hãy đăng ký để nhận thông báo ngay khi chúng tôi ra mắt!
        </Typography>

        {/* Bộ đếm ngược (Countdown) */}
        <Stack 
          direction="row" 
          spacing={4} 
          justifyContent="center" 
          sx={{ mb: 8 }}
        >
          <TimerBox value={timeLeft.days} label="Ngày" />
          <TimerBox value={timeLeft.hours} label="Giờ" />
          <TimerBox value={timeLeft.minutes} label="Phút" />
          <TimerBox value={timeLeft.seconds} label="Giây" />
        </Stack>

        {/* Form đăng ký nhận tin */}
        <Box 
          component="form" 
          sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            maxWidth: '500px',
            mx: 'auto',
            mb: 6
          }}
        >
          <TextField 
            fullWidth 
            variant="outlined" 
            placeholder="Nhập email của bạn..."
            sx={{ bgcolor: 'white', borderRadius: 1 }}
          />
          <Button 
            variant="contained" 
            size="large" 
            sx={{ px: 4, py: 1.5, whiteSpace: 'nowrap', fontWeight: 'bold' }}
          >
            Thông báo cho tôi
          </Button>
        </Box>

        {/* Mạng xã hội */}
        <Stack direction="row" spacing={2} justifyContent="center">
          <IconButton color="primary"><Facebook /></IconButton>
          <IconButton color="primary"><Twitter /></IconButton>
          <IconButton color="primary"><Instagram /></IconButton>
          <IconButton color="primary"><LinkedIn /></IconButton>
        </Stack>
      </Container>
    </Box>
  );
};

export default ComingSoon;