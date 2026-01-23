import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Grid,
  LinearProgress,
  List,
  ListItem,
  Chip,
  IconButton,
} from '@mui/material';
import {
  CreditCard,
  CalendarToday,
  Download,
  CheckCircle,
  ArrowForwardIos,
  ErrorOutline,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { type RootState } from '../../hook/redux/store';
import { cuDanApi } from '../../apis/cuDan.api';
import { formatNumber } from '../../utils/format-number';
import { KyDongPhiApi } from '../../apis/kyDongPhiApi.api';
import { type responseKyDongPhi } from '../../models/kyDongPhi.model';

const ChiPhiPage = () => {
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const [kyDongPhi, setKyDongPhi] = useState<responseKyDongPhi[]>([]);

  useEffect(() => {
    if (stateLogin.user.id) {
      if (stateLogin.user.ma_cu_dan.length > 0) {
        cuDanApi.getId({ id: stateLogin.user.ma_cu_dan[0].id }).then((res) => {
          if (res.success) {
            KyDongPhiApi.getByIdResident(res.data.id).then((response) => {
              if (response.success) {
                setKyDongPhi(response.data);
              }
            });
          }
        });
      }
    }
  }, []);

  return (
    <>
      <title>Hóa đơn & chi phí - Viện Dưỡng Lão</title>

      <Box sx={{ bgcolor: '#f8f9fa', minHeight: '', py: 4, fontFamily:"DM Sans Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif, Apple Color Emoji,Segoe UI Emoji, Segoe UI Symbol"  }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              mb: 3,
            }}
          >
            <Box>
              <Typography variant="h5" fontWeight="bold" fontFamily="">
                Hóa đơn & Chi phí
              </Typography>
              <Typography color="text.secondary">Quản lý tài chính cư dân trong năm .</Typography>
            </Box>
          </Box>
          {stateLogin.user.ma_cu_dan.length > 0 && (
            <>
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Card sx={{ p: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <Typography color="text.secondary" variant="body2">
                      Mức phí hàng tháng
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 1,
                      }}
                    >
                      <Typography variant="h5" fontWeight="bold">
                        {formatNumber(kyDongPhi.length > 0 ? kyDongPhi[0].so_tien_can_dong : 0)}
                        <small style={{ fontSize: 12 }}> VND</small>
                      </Typography>
                      <CalendarToday sx={{ color: '#ccc' }} />
                    </Box>
                    <Chip
                      label="Cố định năm 2026"
                      size="small"
                      sx={{ mt: 1, bgcolor: '#ecfdf5', color: '#10b981', fontWeight: 'bold' }}
                    />
                  </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 8 }}>
                  <Card sx={{ p: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography color="text.secondary" variant="body2">
                        Tổng số tháng
                      </Typography>
                      <Typography variant="body2" fontWeight="bold">
                        Tổng tiền đã đóng
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                      }}
                    >
                      <Typography variant="h6" fontWeight="bold">
                        {kyDongPhi.length} tháng
                      </Typography>
                      <Typography
                        variant="h5"
                        color="primary"
                        fontWeight="bold"
                        sx={{ color: '#10b981' }}
                      >
                        {formatNumber(kyDongPhi.reduce((a, b) => a + b.so_tien_can_dong, 0))} VND
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={25}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        mt: 2,
                        bgcolor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': { bgcolor: '#10b981' },
                      }}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        KHỞI ĐẦU
                      </Typography>
                      <Typography variant="caption" color="text.secondary" fontWeight="bold">
                        HOÀN THÀNH 25%
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              </Grid>

              <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <CreditCard fontSize="small" /> Danh sách hóa đơn
              </Typography>
              <List sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {kyDongPhi.map((item) => (
                  <ListItem
                    key={item.id}
                    sx={{
                      bgcolor: 'white',
                      borderRadius: 3,
                      p: 2,
                      border:
                        item.trang_thai === 'Chưa thanh toán'
                          ? '1px solid #10b981'
                          : '1px solid #eee',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box
                        sx={{
                          p: 1,
                          bgcolor: item.trang_thai === 'Chưa thanh toán' ? '#fff7ed' : '#f0fdf4',
                          borderRadius: 2,
                        }}
                      >
                        <CreditCard
                          sx={{
                            color: item.trang_thai === 'Chưa thanh toán' ? '#f97316' : '#10b981',
                          }}
                        />
                      </Box>
                      <Box>
                        <Typography fontWeight="bold">{item.ma_ky_dong_phi || ''}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Hạn chót: {new Date(item.tao_ngay).toLocaleDateString('vn')}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography fontWeight="bold">
                          {formatNumber(item.so_tien_can_dong)} <small>VND</small>
                        </Typography>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            gap: 0.5,
                          }}
                        >
                          {item.trang_thai === 'Chưa thanh toán' ? (
                            <Typography
                              variant="caption"
                              sx={{
                                color: '#f97316',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                              }}
                            >
                              <ErrorOutline sx={{ fontSize: 12, mr: 0.5 }} /> CHƯA THANH TOÁN
                            </Typography>
                          ) : (
                            <Typography
                              variant="caption"
                              sx={{
                                color: '#10b981',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                              }}
                            >
                              <CheckCircle sx={{ fontSize: 12, mr: 0.5 }} /> ĐÃ THANH TOÁN
                            </Typography>
                          )}
                        </Box>
                      </Box>

                      <IconButton size="small">
                        <Download fontSize="small" />
                      </IconButton>

                      {item.trang_thai === 'Chưa thanh toán' && (
                        <Button
                          variant="contained"
                          size="small"
                          sx={{
                            bgcolor: '#10b981',
                            '&:hover': { bgcolor: '#059669' },
                            borderRadius: 2,
                            textTransform: 'none',
                          }}
                        >
                          Thanh toán
                        </Button>
                      )}
                    </Box>
                  </ListItem>
                ))}
              </List>
            </>
          )}

          {stateLogin.user.ma_cu_dan.length <= 0 && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '50vh',
              }}
            >
              <Typography variant="h3" fontWeight="bold">
                Không có thông tin cư dân
              </Typography>
            </Box>
          )}

          {stateLogin.user.ma_cu_dan.length > 0 && (
            <Box
              sx={{
                mt: 3,
                p: 2,
                bgcolor: '#eff6ff',
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <IconButton size="small" sx={{ bgcolor: '#dbeafe', color: '#3b82f6' }}>
                <ArrowForwardIos sx={{ fontSize: 14 }} />
              </IconButton>
              <Typography variant="body2" color="primary.main">
                <strong>Thông tin hỗ trợ thanh toán:</strong> Mọi thắc mắc về chi phí phát sinh vui
                lòng liên hệ bộ phận kế toán...
              </Typography>
            </Box>
          )}
        </Container>
      </Box>
    </>
  );
};

export default ChiPhiPage;
