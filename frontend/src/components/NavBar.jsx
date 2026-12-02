import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import { NAV_ITEMS } from '../config/navItems';
import { siteName } from '../config/env';

const MOBILE_NAV_ID = 'mobile-nav';

const inlineActiveSx = {
  '&.active': {
    bgcolor: 'primary.dark',
    fontWeight: 'fontWeightBold',
  },
};

const drawerActiveSx = {
  '&.active': {
    bgcolor: 'action.selected',
    color: 'primary.main',
  },
};

export default function NavBar() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  return (
    <AppBar position="static">
      <Toolbar className="gap-2">
        <Typography variant="h6" component="div" noWrap className="min-w-0 flex-1">
          {siteName}
        </Typography>
        {isDesktop ? (
          <nav aria-label="Main" className="flex shrink-0 gap-1">
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                color="inherit"
                className="whitespace-nowrap"
                sx={inlineActiveSx}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        ) : (
          <>
            <IconButton
              color="inherit"
              edge="end"
              aria-label="Open navigation menu"
              aria-controls={MOBILE_NAV_ID}
              aria-expanded={drawerOpen ? 'true' : 'false'}
              onClick={handleDrawerOpen}
              className="shrink-0"
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              id={MOBILE_NAV_ID}
              anchor="right"
              open={drawerOpen}
              onClose={handleDrawerClose}
            >
              <nav aria-label="Mobile main" className="w-64 max-w-full">
                <List>
                  {NAV_ITEMS.map((item) => (
                    <ListItem key={item.path} disablePadding>
                      <ListItemButton
                        component={NavLink}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={handleDrawerClose}
                        sx={drawerActiveSx}
                      >
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </nav>
            </Drawer>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
