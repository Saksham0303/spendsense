import { useState } from 'react';
import { Box, Typography, TextField, Button, styled } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.03); /* Subtle glass effect */
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const StyledTextField = styled(TextField)`
  & .MuiOutlinedInput-root {
    background: rgba(15, 23, 42, 0.6); /* Darker background for contrast */
    border-radius: 12px;
    color: #ffffff; /* pure white text for readability */
    
    & fieldset {
      border-color: rgba(148, 163, 184, 0.3);
    }
    &:hover fieldset {
      border-color: #10b981;
    }
    &.Mui-focused fieldset {
      border-color: #10b981;
    }
  }

  & .MuiInputLabel-root {
    color: #94a3b8; /* Light gray label */
    &.Mui-focused {
      color: #10b981;
    }
  }

  & input::placeholder {
    color: rgba(255, 255, 255, 0.4) !important;
    opacity: 1;
  }
`;

const AddButton = styled(Button)`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  text-transform: none;
  font-weight: 700;
  padding: 12px;
  border-radius: 12px;
  font-size: 16px;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  
  &:hover {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }
`;

const NewTransactions = ({ setTransactions }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState();

    const addTransaction = () => {
        const transaction = {
            id: Math.floor(Math.random() * 1000000),
            text: text,
            amount: +amount
        }
        setTransactions(prevState => [transaction, ...prevState]);
    }

    return (
        <Container>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AddCircleOutlineIcon sx={{ color: '#10b981' }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                    New Transaction
                </Typography>
            </Box>

            <StyledTextField 
                variant="outlined"
                label="Transaction Name" 
                placeholder="e.g. Starbucks Coffee"
                fullWidth
                onChange={(e) => setText(e.target.value)} 
            />

            <StyledTextField 
                variant="outlined"
                label="Amount" 
                placeholder="e.g. -500 (Expense) or 2000 (Income)"
                fullWidth
                type="number"
                onChange={(e) => setAmount(e.target.value)} 
            />

            <Typography variant="caption" sx={{ color: '#94a3b8', mt: -1, ml: 1 }}>
                Use <b>minus (-)</b> for expenses, <b>plus (+)</b> for income
            </Typography>

            <AddButton 
                variant="contained" 
                fullWidth 
                onClick={addTransaction}
            >
                Add Transaction
            </AddButton>
        </Container>
    )
}

export default NewTransactions;