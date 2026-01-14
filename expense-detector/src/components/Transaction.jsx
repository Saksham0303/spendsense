import { ListItem, ListItemText, styled, IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

const StyledListItem = styled(ListItem)`
  margin-bottom: 12px;
  border-radius: 12px;
  padding: 16px 20px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  &:hover {
    transform: translateX(-8px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
`

const DeleteButton = styled(IconButton)`
  color: white;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.3) rotate(20deg);
    background: rgba(255, 255, 255, 0.2);
  }
`

const TransactionText = styled(ListItemText)`
  & .MuiListItemText-primary {
    font-weight: 600;
    font-size: 16px;
  }
`

const AmountText = styled(ListItemText)`
  text-align: right;
  
  & .MuiListItemText-primary {
    font-weight: 700;
    font-size: 18px;
  }
`

const Transaction = ({ transaction, setTransactions, transactions }) => {
  const isIncome = transaction.amount > 0;
  const backgroundColor = isIncome ? '#4caf50' : '#f44336';

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  }

  return (
    <StyledListItem style={{ backgroundColor, color: '#fff' }}>
      <DeleteButton onClick={() => deleteTransaction(transaction.id)}>
        <DeleteIcon />
      </DeleteButton>
      
      <TransactionText primary={transaction.text} />
      
      <AmountText 
        primary={`${isIncome ? '+' : ''}₹${Math.abs(transaction.amount)}`} 
      />
    </StyledListItem>
  );
}

export default Transaction;