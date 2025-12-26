import { SvgColor } from '../components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => <SvgColor src={`/assets/icons/navbar/${name}.svg`} />;

export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
};

export const navData = [
  {
    title: 'Dashboard',
    path: '/',
    icon: icon('ic-analytics'),
  },
  {
    title: 'Cư Dân',
    path: '/cuDan',
    icon: icon('ic-user3'),
  },
  {
    title: 'Người Thân',
    path: '/nguoiThan',
    icon: icon('ic-user3'),
  },
  {
    title: 'Tài khoản',
    path: '/taiKhoan',
    icon: icon('ic-user3'),
  },

  {
    title: 'Báo cáo',
    path: '/baocao',
    icon: icon('ic-user3'),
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
    title: 'Thống kê',
    path: '/',
    icon: icon('ic-analytics'),
  },
  {
    title: 'Cư Dân',
    path: '/cuDan',
    icon: icon('ic-user3'),
  },
  {
    title: 'Hóa đơn & Chi phí',
    path: '/chiPhi',
    icon: icon('ic-user3'),
  },
  {
    title: 'Báo cáo',
    path: '/comingsoon',
    icon: icon('ic-user3'),
  },
];
