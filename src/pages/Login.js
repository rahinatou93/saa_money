import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Link,
  Alert,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Login as LoginIcon,
} from '@mui/icons-material';

const Login = ({ onLogin, onRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulation API
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(145deg, #f8fafc 0%, #e2e8f0 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Éléments décoratifs circulaires */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          border: '40px solid #003087',
          opacity: 0.1,
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 250,
          height: 250,
          borderRadius: '50%',
          border: '30px solid #F59E0B',
          opacity: 0.1,
          zIndex: 0,
        }}
      />

      <Container 
        maxWidth="xs" 
        sx={{ 
          position: 'relative', 
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '100vh',
          py: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            bgcolor: '#FFFFFF',
            border: '1px solid #e2e8f0',
            boxShadow: '0 20px 40px -10px rgba(0,48,135,0.15)',
            transition: 'transform 0.2s',
            '&:hover': {
              transform: 'translateY(-2px)',
            },
            maxHeight: '95vh',
            overflow: 'auto',
            '&::-webkit-scrollbar': {
              width: '4px',
            },
            '&::-webkit-scrollbar-track': {
              background: '#f1f1f1',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#003087',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: '#F59E0B',
            },
          }}
        >
          {/* Logo SAA Money réduit */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
            <Box
              component="img"
              src="/logo.png"
              alt="SAA Money Logo"
              sx={{
                width: 100,
                height: 100,
                objectFit: 'contain',
                mb: 1,
              }}
            />
            {/* Texte "Connexion à votre compte" sans trait de séparation */}
            <Typography
              variant="h6"
              sx={{
                color: '#003087',
                fontWeight: 600,
                fontSize: '1.25rem',
                textAlign: 'center',
                letterSpacing: '0.5px',
              }}
            >
              Connexion à votre compte
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              placeholder="Email professionnel"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              margin="dense"
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#003087', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#f8fafc',
                  '&:hover fieldset': {
                    borderColor: '#003087',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#F59E0B',
                    borderWidth: 2,
                  },
                },
              }}
            />

            <TextField
              fullWidth
              placeholder="Mot de passe"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              required
              margin="dense"
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#003087', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                      sx={{ color: '#003087' }}
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#f8fafc',
                  '&:hover fieldset': {
                    borderColor: '#003087',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#F59E0B',
                    borderWidth: 2,
                  },
                },
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 1 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    size="small"
                    sx={{
                      color: '#003087',
                      '&.Mui-checked': {
                        color: '#F59E0B',
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="caption" sx={{ color: '#475569' }}>
                    Se souvenir de moi
                  </Typography>
                }
              />
              <Link
                href="#"
                variant="caption"
                sx={{
                  color: '#003087',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    color: '#F59E0B',
                    textDecoration: 'underline',
                  },
                }}
              >
                Mot de passe oublié ?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              size="medium"
              disabled={loading}
              startIcon={<LoginIcon />}
              sx={{
                mt: 1.5,
                mb: 1.5,
                py: 1.2,
                borderRadius: 3,
                backgroundColor: '#F59E0B',
                color: '#0F172A',
                fontWeight: 600,
                fontSize: '0.95rem',
                textTransform: 'none',
                border: 'none',
                '&:hover': {
                  backgroundColor: '#D97706',
                },
                '&:disabled': {
                  backgroundColor: '#e2e8f0',
                  color: '#94a3b8',
                },
              }}
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </Button>

            {/* Lien de création de compte */}
            <Box sx={{ textAlign: 'center', mt: 0.5 }}>
              <Typography variant="caption" sx={{ color: '#475569' }}>
                Vous n'avez pas de compte ?{' '}
                <Link
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onRegister) onRegister();
                  }}
                  variant="caption"
                  sx={{
                    color: '#003087',
                    fontWeight: 600,
                    textDecoration: 'none',
                    cursor: 'pointer',
                    '&:hover': {
                      color: '#F59E0B',
                      textDecoration: 'underline',
                    },
                    transition: 'color 0.3s',
                  }}
                >
                  Créer un compte
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>

        {/* Footer simplifié */}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 1,
            color: '#94a3b8',
            fontSize: '0.7rem',
          }}
        >
          SAA Money - Transfert d'argent sécurisé
        </Typography>
      </Container>
    </Box>
  );
};

export default Login;