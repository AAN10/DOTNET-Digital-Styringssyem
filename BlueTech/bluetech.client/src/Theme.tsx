/**
 * @author Marte-Marie Rønningen
 * Theme
 * 
 * Definerer tema for hele applikasjonen
 * 
 */
import {createTheme} from "@mui/material";


export const theme  = createTheme({
    palette: {
        primary: {
            main: '#252859',
        },
        secondary: {
            main: '#F5F6FA',
        },
        background: {
            default: '#FFFFFF',
        },
        text: {
            primary: '#000000',
            secondary: '#FFFFFF',
            disabled: '#737272',
        },  

    },
    typography: {
        fontFamily: '"Outfit" , sans-serif',
        fontSize: 10,
        fontWeightLight: 300,
        fontWeightRegular: 500,
        fontWeightMedium: 500,
        fontWeightBold: 700,
    },

    }
);

export default theme;

const chartColors = {
    primary: '#252859',
    secondary: '#1D2048',
    tertiary: '#2C306C',
    quartenary: '#3B4090',
    quinary: '#4A50B4',
    senary: '#6E73C3',
    septenary: '#9297D2',
}
export {chartColors};