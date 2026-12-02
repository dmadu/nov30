import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import { NAV_ITEMS } from '../config/navItems';
import { siteName } from '../config/env';

const activeSx = { '&.active': { fontWeight: 'fontWeightBold', textDecoration: 'underline' } };

export default function NavBar() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  return (
    <AppBar position="static" color="primary">
      <Toolbar className="gap-2 md:gap-4">
        <div className="min-w-0 flex-1">
          <Typography variant="h6" component="p" noWrap title={siteName}>
            {siteName}
          </Typography>
        </div>
        {isDesktop ? (
          <nav aria-label="Main" className="flex shrink-0 gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                color="inherit"
                sx={activeSx}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        ) : (
          <>
            <div className="shrink-0">
              <IconButton
                color="inherit"
                edge="end"
                aria-label="Open navigation menu"
                aria-expanded={open ? 'true' : 'false'}
                aria-controls="mobile-nav"
                onClick={() => setOpen(true)}
              >
                <MenuIcon />
              </IconButton>
            </div>
            <Drawer id="mobile-nav" anchor="right" open={open} onClose={closeDrawer}>
              <nav aria-label="Main" className="w-64 max-w-full">
                <List>
                  {NAV_ITEMS.map((item) => (
                    <ListItem key={item.path} disablePadding>
                      <ListItemButton
                        component={NavLink}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={closeDrawer}
                        sx={activeSx}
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
