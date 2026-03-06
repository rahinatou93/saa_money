import React from 'react';
import {
  Box,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';

const StatCard = ({ icon, title, value, trend, trendLabel, color = 'blue' }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const iconBg = useColorModeValue(`${color}.50`, `${color}.900`);

  return (
    <Box
      bg={bgColor}
      p={6}
      borderRadius="lg"
      borderWidth="1px"
      borderColor={borderColor}
      boxShadow="sm"
      transition="all 0.2s"
      _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
    >
      <Box display="flex" alignItems="center" mb={4}>
        <Box
          p={2}
          bg={iconBg}
          borderRadius="lg"
          color={`${color}.500`}
          mr={3}
        >
          <Icon as={icon} boxSize={5} />
        </Box>
        <StatLabel fontSize="sm" color="gray.500">
          {title}
        </StatLabel>
      </Box>
      
      <Stat>
        <StatNumber fontSize="2xl" mb={2}>
          {value}
        </StatNumber>
        {trend !== undefined && (
          <StatHelpText>
            <StatArrow type={trend >= 0 ? 'increase' : 'decrease'} />
            {Math.abs(trend)}% {trendLabel}
          </StatHelpText>
        )}
      </Stat>
    </Box>
  );
};

export default StatCard;