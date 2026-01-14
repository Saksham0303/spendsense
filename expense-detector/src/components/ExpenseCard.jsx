import { Box, Card, CardContent, Typography, styled } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const Container = styled(Box)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
`

const StyledCard = styled(Card)`
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 2px solid;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`

const CardHeader = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
`

const CardLabel = styled(Typography)`
  font-size: 14px;
  color: #666;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const AmountText = styled(Typography)`
  font-size: 32px;
  font-weight: bold;
`

const ExpenseCard = ({ transactions }) => {
  const amounts = transactions.map(transaction => transaction.amount);
  const income = amounts
    .filter(amount => amount > 0)
    .reduce((acc, amount) => acc + amount, 0)
    .toFixed(2);
  const expense = (amounts
    .filter(amount => amount < 0)
    .reduce((acc, amount) => acc + amount, 0) * -1)
    .toFixed(2);

  return (
    <Container>
      <StyledCard style={{ borderColor: '#4caf50' }}>
        <CardContent>
          <CardHeader>
            <TrendingUpIcon style={{ color: '#4caf50' }} />
            <CardLabel>Income</CardLabel>
          </CardHeader>
          <AmountText style={{ color: '#4caf50' }}>₹{income}</AmountText>
        </CardContent>
      </StyledCard>
      
      <StyledCard style={{ borderColor: '#f44336' }}>
        <CardContent>
          <CardHeader>
            <TrendingDownIcon style={{ color: '#f44336' }} />
            <CardLabel>Expense</CardLabel>
          </CardHeader>
          <AmountText style={{ color: '#f44336' }}>₹{expense}</AmountText>
        </CardContent>
      </StyledCard>
    </Container>
  );
}

export default ExpenseCard;