import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useCallback, useEffect } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import { useTheme } from '@mui/material/styles';
import ListItemButton from '@mui/material/ListItemButton';
import Drawer, { drawerClasses } from '@mui/material/Drawer';

import { usePathname, useRouter } from '../../routes/hooks';

import { Logo, WebLogo } from '../../components/logo';
import { Scrollbar } from '../../components/scrollbar';

import { NavUpgrade } from '../components/nav-upgrade';
import { WorkspacesPopover } from '../components/workspaces-popover';

import type { NavItem } from '../nav-config-dashboard';
import type { WorkspacesPopoverProps } from '../components/workspaces-popover';
import { useDispatch, useSelector } from 'react-redux';
import { type RootState } from '../../hook/redux/store';
import { Avatar, Button, ButtonBase, Stack, Typography } from '@mui/material';
import { Iconify } from '../../components/iconify';
import { _account } from '../nav-config-account';
import { logout } from '../../hook/redux/reducers/auth';

// ----------------------------------------------------------------------

export type NavContentProps = {
  data: NavItem[];
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
  workspaces: WorkspacesPopoverProps['data'];
  sx?: SxProps<Theme>;
};

export function NavDesktop({
  sx,
  data,
  slots,
  workspaces,
  layoutQuery,
}: NavContentProps & { layoutQuery: Breakpoint }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        pt: 2.5,
        px: 2.5,
        top: 0,
        left: 0,
        height: 1,
        display: 'none',
        position: 'fixed',
        flexDirection: 'column',
        zIndex: 'var(--layout-nav-zIndex)',
        width: 'var(--layout-nav-vertical-width)',
        borderRight: `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}`,
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >

      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Box>
  );
}

// ----------------------------------------------------------------------

export function NavMobile({
  sx,
  data,
  open,
  slots,
  onClose,
  workspaces,
}: NavContentProps & { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      sx={{
        [`& .${drawerClasses.paper}`]: {
          pt: 2.5,
          px: 2.5,
          overflow: 'unset',
          width: 'var(--layout-nav-mobile-width)',
          ...sx,
        },
      }}
    >
      
      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Drawer>
  );
}

// ----------------------------------------------------------------------

export function NavContent({ data, slots, workspaces, sx }: NavContentProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const deny = ['/sign-in', 'sign-in'];

  const handleLogout = useCallback(() => {
    dispatch(logout());
    router.push('/sign-in');
  }, []);

  const checkPermission = (path: string) => {
    if (!deny.includes(path)) {
      if (stateLogin.user.role == 'Admin') {
        return `/admin${path}`;
      }
    }
    return path;
  };
  return (
    <>
      {/* <Logo /> 
       */}
       <WebLogo size={200}/>
      {slots?.topArea}

      {/* {stateLogin.user.role == 'Admin' ? (
        <WorkspacesPopover data={workspaces} sx={{ my: 2 }} />
      ) : (
        <ButtonBase
          disableRipple
          sx={{
            pl: 2,
            py: 3,
            gap: 1.5,
            pr: 1.5,
            width: 1,
            borderRadius: 1.5,
            textAlign: 'left',
            marginBottom: 3,
            justifyContent: 'flex-start',
            bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.08),
            ...sx,
          }}
        >
          <Box
            component="img"
            alt={stateLogin.user.last_name}
            src="https://i0.wp.com/sbcf.fr/wp-content/uploads/2018/03/sbcf-default-avatar.png?ssl=1"
            sx={{ width: 30, height: 30, borderRadius: '50%' }}
          />
          <Box
            sx={{
              gap: 1,
              flexGrow: 1,
              display: 'flex',
              alignItems: 'center',
              typography: 'body2',
              fontWeight: 'fontWeightSemiBold',
            }}
          >
            {stateLogin.user.first_name + ' ' + stateLogin.user.last_name}
          </Box>
          <Iconify width={16} icon="carbon:chevron-sort" sx={{ color: 'text.disabled' }} />
        </ButtonBase>
      )} */}
      <Box
        sx={{
          // my: 3,
          pl: 2,
          // py: 3,
          gap: 1.5,
          pr: 1.5,
          width: 1,
          borderRadius: 1.5,
          textAlign: 'left',
          marginBottom: 3,
          justifyContent: 'flex-start',
          // bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.08),
          ...sx,
        }}
      >
        <></>
      </Box>
      <Scrollbar fillContent>
        <Box
          component="nav"
          sx={[
            {
              display: 'flex',
              flex: '1 1 auto',
              flexDirection: 'column',
            },
            ...(Array.isArray(sx) ? sx : [sx]),
          ]}
        >
          <Box
            component="ul"
            sx={{
              gap: 0.5,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {data.map((item) => {
              const isActived = checkPermission(item.path) === pathname;
              return (
                <ListItem disableGutters disablePadding key={item.title}>
                  <ListItemButton
                    disableGutters
                    onClick={() => router.replace(item.path)}
                    sx={[
                      (theme) => ({
                        pl: 2,
                        py: 1,
                        gap: 2,
                        pr: 1.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        fontWeight: 'fontWeightMedium',
                        color: theme.vars.palette.text.secondary,
                        minHeight: 44,
                        ...(isActived && {
                          fontWeight: 'fontWeightSemiBold',
                          color: theme.vars.palette.primary.main,
                          bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
                          '&:hover': {
                            bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.16),
                          },
                        }),
                      }),
                    ]}
                  >
                    <Box component="span" sx={{ width: 24, height: 24 }}>
                      {item.icon}
                    </Box>

                    <Box component="span" sx={{ flexGrow: 1 }}>
                      {item.title}
                    </Box>

                    {item.info && item.info}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </Box>
        </Box>
      </Scrollbar>

      {slots?.bottomArea}
      <Box mb={2}>
        <UserProfileCard />
        <Button
          fullWidth
          color="error"
          size="medium"
          variant="text"
          onClick={handleLogout}
          sx={{ mt: 2 }}
        >
          Logout
        </Button>
      </Box>

      <NavUpgrade />
    </>
  );
}

const UserProfileCard = () => {
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  return (
    <Box
      sx={{
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00897b15',
        padding: '12px 20px',
        borderRadius: '16px',
        // color: 'white',
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          src="path_to_your_image.jpg"
          sx={{
            width: 40,
            height: 40,
            borderRadius: '16px',
          }}
        />

        <Box>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Typography sx={{ fontWeight: 600, fontSize: '14px', color: '#00897b' }}>
              {stateLogin.user.first_name + ' ' + stateLogin.user.last_name}
            </Typography>
          </Stack>

          <Typography
            sx={{
              color: '#00897b80',
              fontWeight: 500,
              fontSize: '12px',

            }}
          >
            {stateLogin.user.email}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};
