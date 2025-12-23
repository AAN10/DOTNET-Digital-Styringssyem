/**
 * Komponent som viser valg for tidsspann
 * @param {Function} onRangeSelect - Callback for å håndtere valg av tidsspann
 * @author Kjartan Øyen
 */

import { Button, Box } from '@mui/material';
import theme from '../../Theme';

const TimeRangeSelector = ({ onRangeSelect }: { onRangeSelect: (from: string, to: string) => void }) => {
    // hånderer hva som sendet tilbake til onRangeSelect basert på hva bruker har trykket på
    const handleSelect = (hoursAgo: number) => {
        const now = new Date();
        const from = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
        onRangeSelect(from.toISOString(), now.toISOString());
    };
    return (
        <div>
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
            <Button variant="outlined" sx = {{backgroundColor: theme.palette.primary.main, color: theme.palette.text.secondary}} onClick={() => handleSelect(8)}>Siste 8 timer</Button>
            <Button variant="outlined" sx = {{backgroundColor: theme.palette.primary.main, color: theme.palette.text.secondary}}onClick={() => handleSelect(24)}>Siste 24 timer</Button>
            <Button variant="outlined" sx = {{backgroundColor: theme.palette.primary.main, color: theme.palette.text.secondary}}onClick={() => handleSelect(168)}>Siste 7 dager</Button>
        </Box>
        </div>
    );
};
export default TimeRangeSelector