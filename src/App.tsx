import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link as RouterLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import privacyPolicy from "../Privacy-Policy.md?raw";

const navigation = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Delete My Account", to: "/delete-my-account" },
];

const policyContent = privacyPolicy.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "");

function SiteLayout() {
  const { pathname } = useLocation();

  return (
    <Box className="site">
      <AppBar
        component="header"
        position="static"
        color="inherit"
        elevation={0}
        sx={{ backgroundColor: "#FFFFFF" }}
        className="site-header"
      >
        <Toolbar className="site-toolbar">
          <Box
            component={RouterLink}
            to="/"
            className="brand-link"
            aria-label="Lumena home"
          >
            <img className="header-logo" src={`${import.meta.env.BASE_URL}lumena.svg`} alt="Lumena" />
          </Box>
          <Box component="nav" aria-label="Main navigation" className="site-navigation">
            {navigation.map(({ label, to }) => (
              <Button
                key={to}
                component={RouterLink}
                to={to}
                color="primary"
                aria-current={pathname === to ? "page" : undefined}
                className={`navigation-link${pathname === to ? " active" : ""}`}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <Outlet />
    </Box>
  );
}

function HomePage() {
  return (
    <Box component="main" className="home">
      <img className="home-logo" src={`${import.meta.env.BASE_URL}lumena.svg`} alt="Lumena" />
      <img
        className="home-moon"
        src={`${import.meta.env.BASE_URL}Lumena_moon_ringleaf.png`}
        alt="Moon with ringleaf"
      />
      <Typography component="p" variant="h5" className="coming-soon">
        Coming soon.
      </Typography>
    </Box>
  );
}

function DeleteMyAccountPage() {
  return (
    <Box component="main" className="delete-data-page">
      <Box className="content-card delete-data-card">
        <Typography component="h1" className="delete-data-title">
          Delete My Account
        </Typography>
        <Typography component="p" className="delete-data-description">
          To request deletion of your Lumena account, please fill out our account deletion form.
        </Typography>
        <Button
          component="a"
          href="https://docs.google.com/forms/d/e/1FAIpQLSdlKgaBNzhv51wvJk37rX8FMat4BM9_4zlwDRkwWU4aggvLgA/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          className="delete-data-button"
        >
          Open account deletion form
        </Button>
        <Typography component="p" className="delete-data-note">
          The form opens in a new tab.
        </Typography>
      </Box>
    </Box>
  );
}

function PrivacyPolicyPage() {
  return (
    <Box component="main" className="policy-page">
      <Box className="content-card policy-card">
        <Typography component="h1" variant="h4" className="policy-title">
          Privacy Policy
        </Typography>
        <Box className="policy-content">
          <ReactMarkdown>{policyContent}</ReactMarkdown>
        </Box>
      </Box>
    </Box>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="delete-my-account" element={<DeleteMyAccountPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
