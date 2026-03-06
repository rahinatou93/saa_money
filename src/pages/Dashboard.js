import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  AccountBalanceWallet as WalletIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Receipt as ReceiptIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
} from '@mui/icons-material';
import Layout from '../components/Layout';

const Dashboard = ({ onLogout }) => {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation de chargement des données
    setTimeout(() => {
      setStats({
        totalVolume: 45250000,
        totalTransactions: 15420,
        activeUsers: 3241,
        pendingTransactions: 12,
        volumeTrend: 12,
        transactionsTrend: 8,
        usersTrend: 5,
        pendingTrend: -2,
      });

      setTransactions([
        { id: 1, client: 'Amadou Diallo', montant: 75000, date: '2026-03-05', statut: 'complété', type: 'envoi' },
        { id: 2, client: 'Fatima Sow', montant: 120000, date: '2026-03-05', statut: 'en cours', type: 'réception' },
        { id: 3, client: 'Ibrahim Kane', montant: 45000, date: '2026-03-04', statut: 'complété', type: 'envoi' },
        { id: 4, client: 'Aisha Moussa', montant: 200000, date: '2026-03-04', statut: 'en attente', type: 'envoi' },
        { id: 5, client: 'Oumar Traoré', montant: 35000, date: '2026-03-03', statut: 'complété', type: 'réception' },
      ]);
      
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (statut) => {
    switch(statut) {
      case 'complété': return 'success';
      case 'en cours': return 'info';
      case 'en attente': return 'warning';
      default: return 'default';
    }
  };

  const StatCard = ({ icon, title, value, trend, color, bgColor }) => (
    <Card sx={{ 
      height: '100%',
      borderRadius: 4,
      boxShadow: '0 4px 12px rgba(0,48,135,0.08)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 24px rgba(0,48,135,0.12)',
      },
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: bgColor, color: color, width: 48, height: 48, mr: 2 }}>
            {icon}
          </Avatar>
          <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
            {title}
          </Typography>
        </Box>
        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: '#003087', mb: 1 }}>
          {value}
        </Typography>
        {trend !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {trend >= 0 ? (
              <ArrowUpIcon fontSize="small" sx={{ color: '#10b981' }} />
            ) : (
              <ArrowDownIcon fontSize="small" sx={{ color: '#dc2626' }} />
            )}
            <Typography variant="body2" color={trend >= 0 ? 'success.main' : 'error.main'}>
              {Math.abs(trend)}% vs mois dernier
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Layout onLogout={onLogout}>
        <Box sx={{ width: '100%', mt: 4 }}>
          <LinearProgress sx={{ 
            '& .MuiLinearProgress-bar': {
              backgroundColor: '#F59E0B',
            },
            backgroundColor: '#e2e8f0',
            height: 6,
            borderRadius: 3,
          }} />
          <Typography sx={{ mt: 2, textAlign: 'center', color: '#475569' }}>
            Chargement du tableau de bord...
          </Typography>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout onLogout={onLogout}>
      <Box>
        {/* Header avec séparateur inspiré du logo */}
        <Box sx={{ mb: 4, position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#003087' }}>
              Tableau de bord
            </Typography>
            <Box sx={{ 
              width: 8, 
              height: 8, 
              borderRadius: '50%', 
              bgcolor: '#F59E0B',
            }} />
            <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
              SAA Money
            </Typography>
          </Box>
          
          {/* Ligne décorative circulaire */}
          <Box sx={{ 
            display: 'flex', 
            gap: 1,
            mt: 1,
          }}>
            <Box sx={{ width: 40, height: 4, bgcolor: '#003087', borderRadius: 2 }} />
            <Box sx={{ width: 20, height: 4, bgcolor: '#F59E0B', borderRadius: 2 }} />
            <Box sx={{ width: 10, height: 4, bgcolor: '#1E40AF', borderRadius: 2 }} />
          </Box>
        </Box>

        {/* Cartes statistiques avec couleurs SAA Money */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<WalletIcon />}
              title="Volume total"
              value={`${(stats.totalVolume / 1000000).toFixed(1)}M FCFA`}
              trend={stats.volumeTrend}
              color="#003087"
              bgColor="#e6f0ff"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<ReceiptIcon />}
              title="Transactions"
              value={stats.totalTransactions.toLocaleString()}
              trend={stats.transactionsTrend}
              color="#1E40AF"
              bgColor="#e6f0ff"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<PeopleIcon />}
              title="Utilisateurs actifs"
              value={stats.activeUsers.toLocaleString()}
              trend={stats.usersTrend}
              color="#F59E0B"
              bgColor="#fff7e6"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<TrendingUpIcon />}
              title="En attente"
              value={stats.pendingTransactions}
              trend={stats.pendingTrend}
              color="#D97706"
              bgColor="#fff7e6"
            />
          </Grid>
        </Grid>

        {/* Graphique simple aux couleurs SAA */}
        <Card sx={{ 
          mb: 4, 
          borderRadius: 4,
          boxShadow: '0 4px 12px rgba(0,48,135,0.08)',
        }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#003087', mb: 3 }}>
              Activité des transactions
            </Typography>
            <Grid container spacing={1} alignItems="flex-end" sx={{ height: 200 }}>
              {[65, 45, 80, 55, 70, 60, 85].map((value, i) => (
                <Grid item key={i} xs={1.7}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box
                      sx={{
                        height: value * 2,
                        background: i % 2 === 0 
                          ? 'linear-gradient(180deg, #003087 0%, #1E40AF 100%)'
                          : 'linear-gradient(180deg, #F59E0B 0%, #D97706 100%)',
                        borderRadius: '8px 8px 0 0',
                        opacity: 0.9,
                        transition: 'opacity 0.2s, transform 0.2s',
                        '&:hover': { 
                          opacity: 1,
                          transform: 'scale(1.02)',
                        },
                      }}
                    />
                    <Typography variant="caption" sx={{ mt: 1, display: 'block', color: '#475569' }}>
                      J{i+1}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>

        {/* Transactions récentes */}
        <Card sx={{ 
          borderRadius: 4,
          boxShadow: '0 4px 12px rgba(0,48,135,0.08)',
        }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#003087' }}>
                Transactions récentes
              </Typography>
              <Button 
                variant="outlined" 
                size="small" 
                sx={{ 
                  color: '#F59E0B', 
                  borderColor: '#F59E0B',
                  borderRadius: 5,
                  px: 3,
                  '&:hover': {
                    borderColor: '#D97706',
                    color: '#D97706',
                    backgroundColor: '#fff7e6',
                  },
                }}
              >
                Voir tout
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell sx={{ color: '#003087', fontWeight: 700 }}>Client</TableCell>
                    <TableCell sx={{ color: '#003087', fontWeight: 700 }}>Montant</TableCell>
                    <TableCell sx={{ color: '#003087', fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ color: '#003087', fontWeight: 700 }}>Type</TableCell>
                    <TableCell sx={{ color: '#003087', fontWeight: 700 }}>Statut</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id} hover>
                      <TableCell sx={{ fontWeight: 500 }}>{tx.client}</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#003087' }}>
                        {tx.montant.toLocaleString()} FCFA
                      </TableCell>
                      <TableCell sx={{ color: '#475569' }}>{tx.date}</TableCell>
                      <TableCell>
                        <Chip
                          label={tx.type}
                          size="small"
                          sx={{
                            bgcolor: tx.type === 'envoi' ? '#e6f0ff' : '#fff7e6',
                            color: tx.type === 'envoi' ? '#003087' : '#F59E0B',
                            fontWeight: 600,
                            borderRadius: 3,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={tx.statut}
                          size="small"
                          sx={{
                            bgcolor: tx.statut === 'complété' ? '#e6f0ff' 
                              : tx.statut === 'en cours' ? '#fff7e6'
                              : '#fee2e2',
                            color: tx.statut === 'complété' ? '#003087'
                              : tx.statut === 'en cours' ? '#F59E0B'
                              : '#dc2626',
                            fontWeight: 600,
                            borderRadius: 3,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
};

export default Dashboard;