/**
 * Komponent for å legge til en ny bruker til databasen 
 * @author Kjartan Øyen
 */
import { createUser } from "../services/userApi"
import UserSchema from "./UserSchema";
import { Box } from "@mui/material";

// komponent for å legge til en ny bruker til databasen 
const AddUser = () => {

    const handleAddUser = async (formdata: {firstName: string, lastName: string, username: string, password: string, roleId: number}) => {
        try {
            console.log('Adding user:', formdata);
            await createUser(formdata);
        } catch (error) {
            console.error('Error adding user:', error);
        }
        
    }
    return (
        <Box sx={{ width: '100%'}}> 
        <div>
            <h1>Opprett ny bruker</h1>
            <UserSchema onSubmit={handleAddUser} isManager = {true} />
        </div>
       </Box>
    )
}

export default AddUser