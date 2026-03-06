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
  Divider,
  Stepper,
  Step,
  StepLabel,
  Grid,
  MenuItem,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Phone,
  LocationOn,
  Person,
  Email,
  Badge as BadgeIcon,
  AccountBalance as AccountBalanceIcon,
} from '@mui/icons-material';

const steps = ['Informations personnelles', 'Coordonnées', 'Sécurité'];

const Register = ({ onRegister, onLogin }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    // Étape 1
    firstName: '',
    lastName: '',
    type: 'particulier',
    profession: '',
    // Étape 2
    email: '',
    phone: '',
    address: '',
    city: 'Niamey',
    // Étape 3
    password: '',
    confirmPassword: '',
    acceptTerms: false,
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

  const handleNext = () => {
    // Validation basique
    if (activeStep === 0) {
      if (!formData.firstName || !formData.lastName) {
        setError('Veuillez remplir tous les champs obligatoires');
        return;
      }
    }
    if (activeStep === 1) {
      if (!formData.email || !formData.phone) {
        setError('Veuillez remplir tous les champs obligatoires');
        return;
      }
    }
    setError('');
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation du mot de passe
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    if (!formData.acceptTerms) {
      setError('Vous devez accepter les conditions générales');
      return;
    }

    setLoading(true);

    // Simulation API
    setTimeout(() => {
      console.log('Inscription avec:', formData);
      setLoading(false);
      if (onRegister) onRegister();
    }, 1500);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Prénom"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Nom"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeIcon sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Type de compte"
                name="type"
                value={formData.type}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountBalanceIcon sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              >
                <MenuItem value="particulier">Particulier</MenuItem>
                <MenuItem value="commercant">Commerçant</MenuItem>
                <MenuItem value="entreprise">Entreprise</MenuItem>
                <MenuItem value="agent">Agent SAA Money</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Profession (optionnel)"
                name="profession"
                value={formData.profession}
                onChange={handleChange}
                sx={textFieldStyles}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Téléphone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                helperText="Format: +227 XX XX XX XX"
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Adresse"
                name="address"
                value={formData.address}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: '#1E40AF' }} />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Ville"
                name="city"
                value={formData.city}
                onChange={handleChange}
                sx={textFieldStyles}
              >
                <MenuItem value="Niamey">Niamey</MenuItem>
                <MenuItem value="Maradi">Maradi</MenuItem>
                <MenuItem value="Zinder">Zinder</MenuItem>
                <MenuItem value="Agadez">Agadez</MenuItem>
                <MenuItem value="Tahoua">Tahoua</MenuItem>
                <MenuItem value="Dosso">Dosso</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mot de passe"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: '#1E40AF' }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                helperText="8 caractères minimum"
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Confirmer le mot de passe"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                        sx={{ color: '#1E40AF' }}
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={textFieldStyles}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                    sx={{
                      color: '#1E40AF',
                      '&.Mui-checked': {
                        color: '#F59E0B',
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: '#475569' }}>
                    J'accepte les{' '}
                    <Link
                      href="#"
                      sx={{
                        color: '#003087',
                        textDecoration: 'none',
                        '&:hover': { color: '#F59E0B' },
                      }}
                    >
                      conditions générales
                    </Link>{' '}
                    et la{' '}
                    <Link
                      href="#"
                      sx={{
                        color: '#003087',
                        textDecoration: 'none',
                        '&:hover': { color: '#F59E0B' },
                      }}
                    >
                      politique de confidentialité
                    </Link>
                  </Typography>
                }
              />
            </Grid>
          </Grid>
        );

      default:
        return 'Étape inconnue';
    }
  };

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 3,
      '&:hover fieldset': {
        borderColor: '#1E40AF',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#F59E0B',
        borderWidth: 2,
      },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#F59E0B',
    },
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(145deg, #f8fafc 0%, #e2e8f0 100%)',
        position: 'relative',
        overflow: 'hidden',
        py: 4,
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

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 6,
            bgcolor: '#FFFFFF',
            border: '1px solid #e2e8f0',
            boxShadow: '0 20px 40px -10px rgba(0,48,135,0.15)',
          }}
        >
          {/* Logo et en-tête */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
            <Box
              component="img"
              src="/logo.jpeg"
              alt="SAA Money Logo"
              sx={{
                width: 100,
                height: 100,
                objectFit: 'contain',
                mb: 2,
                borderRadius: 2,
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#F59E0B',
                letterSpacing: '-0.5px',
                fontFamily: '"Inter", "Poppins", sans-serif',
                mb: 1,
              }}
            >
              Créer un compte
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                color: '#003087',
                fontWeight: 600,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                mb: 2,
              }}
            >
              SAA Money - Transfert d'argent
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, color: '#1E40AF' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Phone fontSize="small" />
                <Typography variant="caption">+227 96 96 00 29</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <LocationOn fontSize="small" />
                <Typography variant="caption">Niamey, Niger</Typography>
              </Box>
            </Box>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel
                  StepIconProps={{
                    sx: {
                      '&.Mui-completed': { color: '#003087' },
                      '&.Mui-active': { color: '#F59E0B' },
                    },
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={activeStep === steps.length - 1 ? handleSubmit : (e) => e.preventDefault()}>
            {getStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0}
                sx={{
                  color: '#1E40AF',
                  '&:disabled': { color: '#94a3b8' },
                }}
              >
                Retour
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    px: 4,
                    borderRadius: 5,
                    background: 'linear-gradient(45deg, #F59E0B 30%, #D97706 90%)',
                    color: '#0F172A',
                    fontWeight: 700,
                    textTransform: 'none',
                    boxShadow: '0 8px 16px -4px rgba(245,158,11,0.3)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #D97706 30%, #F59E0B 90%)',
                      boxShadow: '0 12px 20px -8px rgba(245,158,11,0.4)',
                    },
                    '&:disabled': {
                      background: '#e2e8f0',
                      color: '#94a3b8',
                    },
                  }}
                >
                  {loading ? 'Inscription en cours...' : 'Créer mon compte'}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  variant="contained"
                  sx={{
                    py: 1.5,
                    px: 4,
                    borderRadius: 5,
                    background: 'linear-gradient(45deg, #003087 30%, #1E40AF 90%)',
                    color: 'white',
                    fontWeight: 700,
                    textTransform: 'none',
                    boxShadow: '0 8px 16px -4px rgba(0,48,135,0.3)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #1E40AF 30%, #003087 90%)',
                      boxShadow: '0 12px 20px -8px rgba(0,48,135,0.4)',
                    },
                  }}
                >
                  Suivant
                </Button>
              )}
            </Box>
          </form>

          <Divider sx={{ my: 4, borderColor: '#e2e8f0' }}>
            <Typography variant="caption" sx={{ color: '#94a3b8', px: 2 }}>
              déjà inscrit ?
            </Typography>
          </Divider>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#475569' }}>
              Vous avez déjà un compte ?{' '}
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (onLogin) onLogin();
                }}
                sx={{
                  color: '#003087',
                  fontWeight: 600,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': {
                    color: '#F59E0B',
                  },
                }}
              >
                Se connecter
              </Link>
            </Typography>
          </Box>
        </Paper>

        {/* Footer */}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 4,
            color: '#475569',
          }}
        >
          © {new Date().getFullYear()} SAA Money - Tous droits réservés
        </Typography>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            color: '#94a3b8',
          }}
        >
          Transfert d'argent sécurisé • Niamey, Niger
        </Typography>
      </Container>
    </Box>
  );
};

export default Register;