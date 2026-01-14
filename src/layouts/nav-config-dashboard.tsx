import { SvgColor } from '../components/svg-color';

// ----------------------------------------------------------------------

export const icon = (name: string, color?: string, size: number = 24) => (
  <SvgColor sx={{ width: size, height: size, color }} src={`/assets/icons/custom/${name}.svg`} />
);

export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
};

export const navData = [
  {
    title: 'Thống kê',
    path: '/',
    icon: icon('ic-analytics'),
  },
  {
    title: 'Cư Dân',
    path: '/cuDan',
    icon: icon('ic-user'),
  },
  {
    title: 'Người Thân',
    path: '/nguoiThan',
    icon: icon('ic-nguoithan'),
  },
  {
    title: 'Tài khoản',
    path: '/taiKhoan',
    icon: icon('ic-taikhoan'),
  },
  {
    title: 'Báo cáo',
    path: '/baocao',
    icon: icon('ic-baocao'),
  },
  {
    title: 'Hóa đơn & Chi phí',
    path: '/hoaDon',
    icon: icon('ic-thanhtoan'),
  },

  // ,
  // {
  //   title: 'Not found',
  //   path: '/404',
  //   icon: icon('ic-disabled'),
  // },
];

export const navDataUser = [
  {
    title: 'Cư Dân',
    path: '/',
    icon: icon('ic-user'),
  },
  {
    title: 'Hóa đơn & Chi phí',
    path: '/chiPhi',
    icon: icon('ic-thanhtoan'),
  },
  {
    title: 'Báo cáo',
    path: '/baoCao',
    icon: icon('ic-baocao'),
  },
];
