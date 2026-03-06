import React from 'react';
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Text,
  Heading,
  Button,
  HStack,
  useColorModeValue,
} from '@chakra-ui/react';

const TransactionTable = ({ transactions }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const getStatusColor = (statut) => {
    switch(statut) {
      case 'complété': return 'green';
      case 'en cours': return 'blue';
      case 'en attente': return 'yellow';
      default: return 'gray';
    }
  };

  const getTypeColor = (type) => {
    return type === 'envoi' ? 'orange' : 'teal';
  };

  return (
    <Box
      bg={bgColor}
      p={6}
      borderRadius="lg"
      borderWidth="1px"
      borderColor={borderColor}
      boxShadow="sm"
    >
      <HStack justify="space-between" mb={4}>
        <Heading size="md">Transactions récentes</Heading>
        <Button size="sm" colorScheme="blue" variant="ghost">
          Voir tout
        </Button>
      </HStack>

      <Box overflowX="auto">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Client</Th>
              <Th>Montant</Th>
              <Th>Date</Th>
              <Th>Type</Th>
              <Th>Statut</Th>
            </Tr>
          </Thead>
          <Tbody>
            {transactions.map((tx) => (
              <Tr key={tx.id}>
                <Td fontWeight="medium">{tx.client}</Td>
                <Td>{tx.montant.toLocaleString()} FCFA</Td>
                <Td>{tx.date}</Td>
                <Td>
                  <Badge colorScheme={getTypeColor(tx.type)}>
                    {tx.type}
                  </Badge>
                </Td>
                <Td>
                  <Badge colorScheme={getStatusColor(tx.statut)}>
                    {tx.statut}
                  </Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {transactions.length === 0 && (
        <Text textAlign="center" color="gray.500" py={4}>
          Aucune transaction récente
        </Text>
      )}
    </Box>
  );
};

export default TransactionTable;