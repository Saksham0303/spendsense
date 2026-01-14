import { useState } from 'react';
import { Typography, styled, Box } from '@mui/material';

// Components
import Balance from './components/Balance';
import ExpenseCard from './components/ExpenseCard';
import NewTransactions from './components/NewTransactions';
import Transactions from './components/Transactions';

const AppContainer = styled(Box)`
  min-height: 100vh;
  background-color: #020617;
  background-image: 
    radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.1) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(59, 130, 246, 0.1) 0px, transparent 50%);
  padding: 60px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PrimeHeader = styled(Typography)`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 800;
  font-size: 3.5rem;
  letter-spacing: -3px;
  margin-bottom: 40px;
  background: linear-gradient(to bottom, #fff 30%, #475569 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.1));
`;

const MainGrid = styled(Box)`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 30px;
  width: 100%;
  max-width: 1200px;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const SectionCard = styled(Box)`
  background: rgba(15, 23, 42, 0.3);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 32px;
  padding: 35px;
  height: fit-content;
`;

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Salary', amount: 5000 },
    { id: 2, text: 'Groceries', amount: -150 },
    { id: 3, text: 'Netflix', amount: -15 },
  ]);

  return (
    <AppContainer>
      <PrimeHeader>SpendSense</PrimeHeader>
      
      <MainGrid>
        {/* Analytics & Entry Side */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <SectionCard>
            <Balance transactions={transactions} />
            <ExpenseCard transactions={transactions} />
          </SectionCard>
          
          <SectionCard>
            <NewTransactions setTransactions={setTransactions} />
          </SectionCard>
        </Box>

        {/* History Side */}
        <SectionCard sx={{ maxHeight: '750px', overflowY: 'auto' }}>
          <Typography sx={{ color: '#94a3b8', fontWeight: 800, mb: 3, letterSpacing: 2, fontSize: '0.75rem' }}>
            TRANSACTION CHRONICLE
          </Typography>
          <Transactions transactions={transactions} setTransactions={setTransactions} />
        </SectionCard>
      </MainGrid>
    </AppContainer>
  );
}

export default App;