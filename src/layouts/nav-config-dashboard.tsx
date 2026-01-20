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
    title: 'Cư dân',
    path: '/cudan',
    icon: icon('ic-user'),
  },
  {
    title: 'Người thân',
    path: '/nguoithan',
    icon: icon('ic-nguoithan'),
  },
  {
    title: 'Tài khoản',
    path: '/taikhoan',
    icon: icon('ic-taikhoan'),
  },
  {
    title: 'Báo cáo',
    path: '/baocao',
    icon: icon('ic-baocao'),
  },
  {
    title: 'Hóa đơn & chi phí',
    path: '/hoadon',
    icon: icon('ic-thanhtoan'),
  }
];

export const navDataUser = [
  {
    title: 'Cư dân',
    path: '/',
    icon: icon('ic-user'),
  },
  {
    title: 'Hóa đơn & chi phí',
    path: '/chiphi',
    icon: icon('ic-thanhtoan'),
  },
  {
    title: 'Báo cáo',
    path: '/baocao',
    icon: icon('ic-baocao'),
  },
];
