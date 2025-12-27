import React, { useEffect, useState } from 'react';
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
import { cuDanModel, type responseCuDan } from '../../models/cudan.model';
import { formatNumber } from '../../utils/format-number';
import { type responseThanhToan, thanhToanModel } from '../../models/thanhToan.model';
import { thanhToanApi } from '../../apis/thanhToan.api';

const InvoiceApp = () => {
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const [cuDan, setCuDan] = useState<responseCuDan>(cuDanModel.init);
  const [thanhToan, setThanhToan] = useState<responseThanhToan[]>([])

  const invoices = [
    {
      id: 'INV-2024-04',
      month: 'Tháng 04/2024',
      amount: '12,500,000',
      deadline: '2024-04-10',
      status: 'pending',
    },
    {
      id: 'INV-2024-03',
      month: 'Tháng 03/2024',
      amount: '12,500,000',
      deadline: '2024-03-10',
      status: 'paid',
    },
    {
      id: 'INV-2024-02',
      month: 'Tháng 02/2024',
      amount: '12,500,000',
      deadline: '2024-02-10',
      status: 'paid',
    },
    {
      id: 'INV-2024-01',
      month: 'Tháng 01/2024',
      amount: '12,500,000',
      deadline: '2024-01-10',
      status: 'paid',
    },
  ];

  useEffect(() => {
    if (stateLogin.user.id) {
      if (stateLogin.user.ma_cu_dan.length > 0) {
        cuDanApi.getId({ id: stateLogin.user.ma_cu_dan[0].id }).then((res) => {
          if (res.success) {
            setCuDan(res.data);
            thanhToanApi.getIdResident(res.data.id)
            .then((response) => {
              if(response.success){
                setThanhToan(response.data)
              }
            })
          }
        });
      }
    }
  }, []);

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '', py: 4 }}>
      <Container maxWidth="lg">
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight="bold">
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
                      {formatNumber(cuDan.phi_dong)}
                      <small style={{ fontSize: 12 }}> VND</small>
                    </Typography>
                    <CalendarToday sx={{ color: '#ccc' }} />
                  </Box>
                  <Chip
                    label="Cố định năm 2024"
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
                      {cuDan.tong_so_thang} 
                    </Typography>
                    <Typography
                      variant="h5"
                      color="primary"
                      fontWeight="bold"
                      sx={{ color: '#10b981' }}
                    >
                      {formatNumber(cuDan.tong_so_tien_da_dong)} VND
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
              {thanhToan.map((item) => (
                <ListItem
                  key={item.id}
                  sx={{
                    bgcolor: 'white',
                    borderRadius: 3,
                    p: 2,
                    border: item.trang_thai === 'Chưa thanh toán' ? '1px solid #10b981' : '1px solid #eee',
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
                        sx={{ color: item.trang_thai === 'Chưa thanh toán' ? '#f97316' : '#10b981' }}
                      />
                    </Box>
                    <Box>
                      <Typography fontWeight="bold">Viện dưỡng lão {item.ky_dong_phi}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Mã: {item.ma_lich_su_thanh_toan} • Hạn chót: {item.ky_dong_phi}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography fontWeight="bold">
                        {formatNumber(item.so_tien)} <small>VND</small>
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
  );
};

export default InvoiceApp;
