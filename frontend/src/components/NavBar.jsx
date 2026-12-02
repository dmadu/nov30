import { NavLink } from 'react-router-dom';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { siteName } from '../config/env.js';
import { NAV_ITEMS } from '../config/navItems.js';

const navButtonSx = {
  borderRadius: 0,
  borderBottom: 2,
  borderColor: 'transparent',
  '&.active': {
    borderColor: 'primary.contrastText',
    fontWeight: 'fontWeightBold',
  },
};

export default function NavBar() {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar>
        <div className="flex w-full items-center justify-between gap-4">
          <Typography variant="h6" component="div" noWrap>
            {siteName}
          </Typography>
          <nav aria-label="Main" className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                color="inherit"
                sx={navButtonSx}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </Toolbar>
    </AppBar>
  );
}
