import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, Card, Typography, Avatar, Chip, Button, Stack } from '@mui/material';
import { Badge as BadgeIcon, Phone, Favorite } from '@mui/icons-material';
import { cuDanModel, type responseCuDan } from '../../models/cudan.model';
import { useSelector } from 'react-redux';
import { type RootState } from '../../hook/redux/store';
import { cuDanApi } from '../../apis/cuDan.api';
import { type responseNguoiThan } from '../../models/nguoithan.model';
import { nguoiThanApi } from '../../apis/nguoiThan.api';
import { icon } from '../../layouts/nav-config-dashboard';
import dayjs from 'dayjs';

const ResidentProfile = () => {
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const [cuDan, setCuDan] = useState<responseCuDan>(cuDanModel.init);
  const [listNguoiThan, setListNguoiThan] = useState<responseNguoiThan[]>([]);

  useEffect(() => {
    setListNguoiThan([]);
    if (stateLogin.user.id) {
      if (stateLogin.user.ma_cu_dan.length > 0) {
        cuDanApi.getId({ id: stateLogin.user.ma_cu_dan[0].id }).then((response) => {
          if (response.success) {
            setCuDan(response.data);
            const list = response.data.ma_nguoi_than;
            if (list.length > 0) {
              list.map((value) => {
                nguoiThanApi.getId(value.id).then((response2) => {
                  if (response2.success) {
                    setListNguoiThan((pre) => [...pre, response2.data]);
                  }
                });
              });
            }
          }
        });
      }
    }
  }, []);
  return (
    <>
      <title>Cư dân - Viện Dưỡng Lão</title>
      <Box
        sx={{
          minHeight: stateLogin.user.ma_cu_dan.length <= 0 ? '40vh' : '100vh',
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                Hồ sơ Cư dân chi tiết
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Thông tin hành chính, cá nhân và tình trạng sức khỏe của cư dân.
              </Typography>
            </Box>
            {stateLogin.user.ma_cu_dan.length > 0 && (
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" sx={{ borderRadius: 2 }}>
                  Tải hồ sơ PDF
                </Button>
                <Button variant="contained" color="success" sx={{ borderRadius: 2 }}>
                  Chỉnh sửa
                </Button>
              </Stack>
            )}
          </Stack>

          {stateLogin.user.ma_cu_dan.length > 0 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Card sx={{ p: 3, textAlign: 'center', borderRadius: 4 }}>
                  <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                    <Avatar
                      src={
                        cuDan.anh_chan_dung ||
                        'https://www.svgrepo.com/show/452030/avatar-default.svg'
                      }
                      sx={{
                        width: 120,
                        height: 120,
                        margin: '0 auto',
                        border: '4px solid #fff',
                        boxShadow: 2,
                      }}
                    />
                    <Chip
                      label={cuDan.tinh_trang_o}
                      size="small"
                      color="success"
                      sx={{
                        position: 'absolute',
                        bottom: -5,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontWeight: 'bold',
                      }}
                    />
                  </Box>

                  <Typography variant="h5" fontWeight="bold">
                    {cuDan.ho_va_ten}
                  </Typography>
                  <Typography variant="body2" color="success.main" fontWeight="bold" gutterBottom>
                    {cuDan.ma_cu_dan}
                  </Typography>

                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid size={6}>
                      <Box sx={{ bgcolor: '#f0f4f8', p: 1, borderRadius: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Tuổi
                        </Typography>
                        <Typography variant="h6" fontWeight="bold">
                          {cuDan.tuoi}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={6}>
                      <Box sx={{ bgcolor: '#f0f4f8', p: 1, borderRadius: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Giới tính
                        </Typography>
                        <Typography variant="h6" fontWeight="bold">
                          {cuDan.gioi_tinh}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Stack direction="row" spacing={1} sx={{ mt: 3 }} justifyContent="center">
                    <Chip label="Khu vực: Thái Nguyên" variant="outlined" size="small" />
                  </Stack>
                </Card>

                <Card sx={{ p: 3, textAlign: 'center', borderRadius: 4, mt: 3 }}>
                  <Box textAlign="left">
                    <Typography
                      variant="subtitle2"
                      sx={{ display: 'flex', alignItems: 'center', mb: 2 }}
                    >
                      <Phone sx={{ fontSize: 18, mr: 1 }} /> Liên hệ khẩn cấp
                    </Typography>

                    {listNguoiThan.map((value, i) => (
                      <Stack
                        direction="row"
                        marginBottom={2}
                        spacing={2}
                        alignItems="center"
                        key={value.ma_nguoi_than + i}
                      >
                        <Avatar sx={{ bgcolor: '#e3f2fd', color: '#1976d2' }}>TB</Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {value.ho_va_ten} - {value.moi_quan_he}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {value.so_dien_thoai}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Box>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={3}>
                  <Card sx={{ p: 3, borderRadius: 4 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      sx={{ display: 'flex', alignItems: 'center', mb: 3, color: 'success.main' }}
                    >
                      <BadgeIcon sx={{ mr: 1 }} /> Thông tin cá nhân & Hành chính
                    </Typography>
                    <Grid container spacing={3}>
                      <InfoResident cuDan={cuDan} />
                    </Grid>
                  </Card>
                  <Card sx={{ p: 3, borderRadius: 4 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                      <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        sx={{ display: 'flex', alignItems: 'center', color: '#d32f2f' }}
                      >
                        <Favorite sx={{ mr: 1 }} /> Chỉ số sức khỏe gần nhất
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Cập nhật: 10:00 AM Hôm nay
                      </Typography>
                    </Stack>
                    <Grid container spacing={2} justifyContent="center">
                      <Grid>
                        <Box sx={{ p: 2, border: '1px solid #ffebee', borderRadius: 2 }}>
                          <Typography variant="caption" color="error">
                            NHỊP TIM
                          </Typography>
                          <Typography variant="h5" fontWeight="bold" color="error">
                            72 <small style={{ fontSize: 12 }}>bpm</small>
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid>
                        <Box sx={{ p: 2, border: '1px solid #e3f2fd', borderRadius: 2 }}>
                          <Typography variant="caption" color="primary">
                            HUYẾT ÁP
                          </Typography>
                          <Typography variant="h5" fontWeight="bold" color="primary">
                            120/80 <small style={{ fontSize: 12 }}>mmHg</small>
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid>
                        <Box sx={{ p: 2, border: '1px solid #fff3e0', borderRadius: 2 }}>
                          <Typography variant="caption" color="warning.main">
                            NHIỆT ĐỘ
                          </Typography>
                          <Typography variant="h5" fontWeight="bold" color="warning.main">
                            36.6 <small style={{ fontSize: 12 }}>°C</small>
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Card>
                </Stack>
              </Grid>
            </Grid>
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
        </Container>
      </Box>
    </>
  );
};

const InfoResident = ({ cuDan }: { cuDan: responseCuDan }) => (
  <>
    <Grid size={6}>
      <Stack direction="row" spacing={2} display="flex" alignItems="center">
        <Box sx={{ color: 'text.secondary' }}>{icon('ic-cccd')}</Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            CMND/CCCD
          </Typography>
          <Typography variant="body2" fontWeight="500">
            {cuDan.cccd}
          </Typography>
        </Box>
      </Stack>
    </Grid>
    <Grid size={6}>
      <Stack direction="row" spacing={2} display="flex" alignItems="center">
        <Box sx={{ color: 'text.secondary' }}>{icon('ic-lich')}</Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Ngày sinh
          </Typography>
          <Typography variant="body2" fontWeight="500">
            {dayjs(cuDan.ngay_sinh).format('DD/MM/YYYY')}
          </Typography>
        </Box>
      </Stack>
    </Grid>
    <Grid size={6}>
      <Stack direction="row" spacing={2} display="flex" alignItems="center">
        <Box sx={{ color: 'text.secondary' }}>{icon('ic-lich')}</Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Ngày bắt đầu
          </Typography>
          <Typography variant="body2" fontWeight="500">
            {dayjs(cuDan.ngay_bat_dau).format('DD/MM/YYYY')}
          </Typography>
        </Box>
      </Stack>
    </Grid>
    <Grid size={6}>
      <Stack direction="row" spacing={2} display="flex" alignItems="center">
        <Box sx={{ color: 'text.secondary' }}>{icon('ic-vitri')}</Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Địa chỉ
          </Typography>
          <Typography variant="body2" fontWeight="500">
            {cuDan.dia_chi}
          </Typography>
        </Box>
      </Stack>
    </Grid>
  </>
);
export default ResidentProfile;
