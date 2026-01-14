import { Box, Typography, styled } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

const BalanceBox = styled(Box)`
  background: linear-gradient(135deg, #e91e63 0%, #f44336 100%);
  padding: 30px;
  border-radius: 20px;
  margin-bottom: 30px;
  box-shadow: 0 8px 25px rgba(233, 30, 99, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  }
`

const BalanceLabel = styled(Typography)`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`

const BalanceAmount = styled(Typography)`
  font-size: 48px;
  font-weight: bold;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
`

const Balance = ({ transactions }) => {
  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, amount) => acc + amount, 0).toFixed(2);

  return (
    <BalanceBox>
      <BalanceLabel>
        <AccountBalanceWalletIcon />
        Your Balance
      </BalanceLabel>
      <BalanceAmount>₹{total}</BalanceAmount>
    </BalanceBox>
  );
}

export default Balance;