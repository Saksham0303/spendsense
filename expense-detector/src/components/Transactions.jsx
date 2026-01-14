import { Box, Typography, List, styled } from "@mui/material";
import Transaction from "./Transaction";
import HistoryIcon from '@mui/icons-material/History';

const Container = styled(Box)`
  background: #f8f9fa;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  height: 100%;
  display: flex;
  flex-direction: column;
`

const Title = styled(Typography)`
  color: #333;
  font-weight: 700;
  font-size: 22px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`

const TransactionList = styled(List)`
  flex: 1;
  overflow-y: auto;
  max-height: 500px;
  padding-right: 10px;
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #e0e0e0;
    border-radius: 10px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 10px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  }
`

const EmptyState = styled(Box)`
  text-align: center;
  padding: 40px 20px;
  color: #999;
`

const Transactions = ({ transactions, setTransactions }) => {
  return (
    <Container>
      <Title variant="h5">
        <HistoryIcon />
        Transaction History
      </Title>
      
      {transactions.length === 0 ? (
        <EmptyState>
          <Typography variant="h6">No transactions yet!</Typography>
          <Typography variant="body2">Add your first transaction to get started.</Typography>
        </EmptyState>
      ) : (
        <TransactionList>
          {transactions.map(transaction => (
            <Transaction 
              key={transaction.id} 
              transaction={transaction} 
              setTransactions={setTransactions} 
              transactions={transactions} 
            />
          ))}
        </TransactionList>
      )}
    </Container>
  );
}

export default Transactions;