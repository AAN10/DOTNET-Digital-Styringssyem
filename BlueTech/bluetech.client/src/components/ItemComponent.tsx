/**
 * @author Marte-Marie Rønningen
 * ItemComponent
 * 
 * Komponent for å vise informasjon i som et Item (typ en boks) med styling, som alle andre komponenter brukes i. 
 * Dette for å sikre at alle komponenter har samme styling.
 * 
 * @param {ItemWithLabelProps} props
 */
import { Paper, styled } from '@mui/material';

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'left',
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.default,
  boxSizing: 'border-box',
  boxShadow: '0px 50px 100px -20px rgba(50, 50, 93, 0.25), 0px 30px 60px -30px rgba(0, 0, 0, 0.3)',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 10
}));



const Label = styled('div')(({ theme }) => ({
  top: 10,
  fontSize: 12,
  fontWeight: 'bold',
  color: theme.palette.text.disabled, 
  paddingBottom: theme.spacing(0.3),
}));

interface ItemWithLabelProps {
  label: string;
  children: React.ReactNode;
}

export default function ItemWithLabel({ label, children }: ItemWithLabelProps) {
  return (
<Item>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
        <Label>{label}</Label>
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%'}}>
          {children}
        </div>
      </div>
    </Item>
  );
}