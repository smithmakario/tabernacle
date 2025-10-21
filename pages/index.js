import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Button, 
  Typography, 
  Box, 
  Grid, 
  Card, 
  CardContent,
  Container,
  IconButton
} from '@mui/material';
import {
  People as PeopleIcon,
  Event as EventIcon,
  Payment as PaymentIcon,
  Assessment as AssessmentIcon,
  Email as EmailIcon,
  Security as SecurityIcon,
  Phone as PhoneIcon,
  Email as EmailIconOutlined,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon
} from '@mui/icons-material';

export default function Home() {
  const features = [
    {
      icon: <PeopleIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Member Directory & Profiles',
      description: 'Comprehensive member management with detailed profiles, contact information, and family relationships.'
    },
    {
      icon: <EventIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Event & Calendar Management',
      description: 'Plan, schedule, and manage church events, services, and activities with integrated calendar system.'
    },
    {
      icon: <PaymentIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Online Giving & Financial Reports',
      description: 'Secure online donation processing with detailed financial reporting and tax documentation.'
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Attendance Tracking',
      description: 'Track member attendance, generate reports, and monitor engagement across all activities.'
    },
    {
      icon: <EmailIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Communication Tools',
      description: 'Send emails and SMS notifications to keep your congregation informed and engaged.'
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 48, color: '#2563eb' }} />,
      title: 'Role-Based Access',
      description: 'Secure access levels for admins, pastors, and volunteers with customizable permissions.'
    }
  ];

  const benefits = [
    'Streamline member management with digital profiles',
    'Automate giving and tithes tracking',
    'Coordinate events effortlessly',
    'Engage your congregation with real-time updates'
  ];

  return (
    <>
      <Head>
        <title>ShepherdFlow - Church Management Made Simple</title>
        <meta name="description" content="Simplify church operations and strengthen your community with ShepherdFlow's comprehensive church management platform." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Box sx={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        {/* Navigation Header */}
        <Box sx={{ 
          backgroundColor: 'white', 
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}>
          <Container maxWidth="lg">
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              py: 2 
            }}>
              <Typography variant="h4" sx={{ 
                fontWeight: 'bold', 
                color: '#2563eb',
                fontSize: { xs: '1.5rem', md: '2rem' }
              }}>
                ShepherdFlow
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Link href="/login" passHref>
                  <Button 
                    variant="outlined" 
                    sx={{ 
                      borderColor: '#2563eb', 
                      color: '#2563eb',
                      '&:hover': { borderColor: '#1d4ed8', backgroundColor: '#eff6ff' }
                    }}
                  >
                    Sign In
                  </Button>
                </Link>
                <Button 
                  variant="contained"
                  sx={{ 
                    backgroundColor: '#059669',
                    '&:hover': { backgroundColor: '#047857' }
                  }}
                >
                  Request Demo
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Hero Section */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          py: { xs: 8, md: 12 }
        }}>
          <Container maxWidth="lg">
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h2" sx={{ 
                  fontWeight: 'bold', 
                  color: '#1e293b',
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.2
                }}>
                  Simplify Church Operations, Strengthen Your Community
                </Typography>
                <Typography variant="h6" sx={{ 
                  color: '#64748b', 
                  mb: 4,
                  lineHeight: 1.6,
                  fontSize: { xs: '1.1rem', md: '1.25rem' }
                }}>
                  ShepherdFlow helps churches manage members, events, donations, and communications in one integrated platform. Focus on ministry while we handle the administration.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                  <Button 
                    variant="contained" 
                    size="large"
                    sx={{ 
                      backgroundColor: '#059669',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': { backgroundColor: '#047857' }
                    }}
                  >
                    Request a Demo
                  </Button>
                  <Link href="/login" passHref>
                    <Button 
                      variant="outlined" 
                      size="large"
                      sx={{ 
                        borderColor: '#2563eb', 
                        color: '#2563eb',
                        px: 4,
                        py: 1.5,
                        fontSize: '1.1rem',
                        '&:hover': { borderColor: '#1d4ed8', backgroundColor: '#eff6ff' }
                      }}
                    >
                      Login to Dashboard
                    </Button>
                  </Link>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '400px',
                  backgroundColor: 'white',
                  borderRadius: 3,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}>
                  <Typography variant="h6" color="text.secondary">
                    Dashboard Preview
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Key Benefits Section */}
        <Box sx={{ py: { xs: 8, md: 10 }, backgroundColor: 'white' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ 
              textAlign: 'center', 
              fontWeight: 'bold', 
              color: '#1e293b',
              mb: 6,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}>
              Why Choose ShepherdFlow?
            </Typography>
            <Grid container spacing={4}>
              {benefits.map((benefit, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card sx={{ 
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                    border: '1px solid #e2e8f0',
                    '&:hover': { boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }
                  }}>
                    <CardContent>
                      <Typography variant="body1" sx={{ 
                        color: '#475569',
                        lineHeight: 1.6,
                        fontSize: '1rem'
                      }}>
                        {benefit}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Features Section */}
        <Box sx={{ py: { xs: 8, md: 10 }, backgroundColor: '#f8fafc' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ 
              textAlign: 'center', 
              fontWeight: 'bold', 
              color: '#1e293b',
              mb: 6,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}>
              Powerful Features for Modern Ministry
            </Typography>
            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card sx={{ 
                    height: '100%',
                    p: 3,
                    textAlign: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                    border: '1px solid #e2e8f0',
                    '&:hover': { boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }
                  }}>
                    <CardContent>
                      <Box sx={{ mb: 2 }}>
                        {feature.icon}
                      </Box>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 'bold', 
                        color: '#1e293b',
                        mb: 2
                      }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" sx={{ 
                        color: '#64748b',
                        lineHeight: 1.6
                      }}>
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Call-to-Action Section */}
        <Box sx={{ 
          py: { xs: 8, md: 10 }, 
          backgroundColor: '#2563eb',
          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
        }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ 
                fontWeight: 'bold', 
                color: 'white',
                mb: 3,
                fontSize: { xs: '2rem', md: '2.5rem' }
              }}>
                Ready to Transform Your Ministry?
              </Typography>
              <Typography variant="h6" sx={{ 
                color: '#dbeafe', 
                mb: 4,
                lineHeight: 1.6,
                fontSize: { xs: '1.1rem', md: '1.25rem' }
              }}>
                Join hundreds of churches using ShepherdFlow to stay organized and connected.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexDirection: { xs: 'column', sm: 'row' } }}>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    backgroundColor: 'white',
                    color: '#2563eb',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    '&:hover': { backgroundColor: '#f8fafc' }
                  }}
                >
                  Schedule a Free Demo
                </Button>
                <Link href="/login" passHref>
                  <Button 
                    variant="outlined" 
                    size="large"
                    sx={{ 
                      borderColor: 'white', 
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                    }}
                  >
                    Sign In
                  </Button>
                </Link>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Footer */}
        <Box sx={{ 
          py: 6, 
          backgroundColor: '#1e293b',
          color: 'white'
        }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h5" sx={{ 
                  fontWeight: 'bold', 
                  mb: 2,
                  color: '#3b82f6'
                }}>
                  ShepherdFlow
                </Typography>
                <Typography variant="body2" sx={{ 
                  color: '#94a3b8',
                  mb: 2
                }}>
                  Empowering churches with modern management tools for stronger communities.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton sx={{ color: '#94a3b8' }}>
                    <FacebookIcon />
                  </IconButton>
                  <IconButton sx={{ color: '#94a3b8' }}>
                    <TwitterIcon />
                  </IconButton>
                  <IconButton sx={{ color: '#94a3b8' }}>
                    <LinkedInIcon />
                  </IconButton>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ 
                  fontWeight: 'bold', 
                  mb: 2,
                  color: 'white'
                }}>
                  Quick Links
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Typography variant="body2" sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>
                    Privacy Policy
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>
                    Terms of Service
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>
                    Contact Support
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ 
              borderTop: '1px solid #334155', 
              mt: 4, 
              pt: 4, 
              textAlign: 'center' 
            }}>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                © 2024 ShepherdFlow. All rights reserved.
              </Typography>
            </Box>
          </Container>
        </Box>
      </Box>
    </>
  );
}
