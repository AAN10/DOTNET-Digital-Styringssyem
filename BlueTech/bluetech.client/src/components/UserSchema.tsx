/**
 * Enkel komponent for håndtering av brukerinformasjon i et skjema
 * @param {Object} props - Props for komponenten
 * @author Kjartan Øyen
 */

import { useState } from "react"
import './UserSchema.css'

// kompnent som brukes både i add og rediger bruker

interface UserSchemaProps {
    initialData?: { firstName: string, lastName: string, username: string, password: string, roleId: number };
    onSubmit: (data: { firstName: string, lastName: string, username: string, password: string, roleId: number }) => void; 
    isManager: boolean
}

const UserSchema = ({initialData, onSubmit, isManager}: UserSchemaProps) => {
    const [formdata, setFormdata] = useState({
        firstName: initialData?.firstName || '',
        lastName: initialData?.lastName || '',
        username: initialData?.username || '',
        password: initialData?.password || '',
        roleId: initialData?.roleId || 1
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormdata({...formdata, [e.target.name]: e.target.value})
        // hvis bruker ikke har tastet inn brukernavn, legger vi de to første bokstavene i fornavn og etternavn der
        
        /* dette funker ikke..
        if (e.target.name === 'username' && e.target.value === '') {
            setFormdata({...formdata, [e.target.name]: formdata.firstName.substring(0, 2) + formdata.lastName.substring(0, 2)});
        }*/
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formdata);
    };


    return (
        <div id="container">
        <form onSubmit={handleSubmit}>
            {isManager && <>
            <div className="form-group">
                <label htmlFor="firstName">
                    Fornavn:
                </label>
                    <input id="firstName" name="firstName" type="text" value={formdata.firstName} onChange={handleChange} />
                    </div>
                
            <div className="form-group">
                <label htmlFor="lastName">
                    Etternavn:
                </label>
                    <input id="lastName" name="lastName" type="text"value={formdata.lastName} onChange={handleChange} />
                    </div>
                
            </>}
            <div className="form-group">
            <label htmlFor="username">
                Brukernavn: 
            </label>
            
                <input id="username" name="username" type="text" value={formdata.username} onChange={handleChange} />
            </div>
    
            <div className="form-group">

                <label htmlFor="password">
                    Passord:
                </label>
                    <input id="password" type="password" name="password" value={formdata.password} onChange={handleChange} />
            </div>
       
            {isManager && (
                <div className="form-group">
                    <label htmlFor="roleId">
                    Rolle:
                </label>
                <select name="roleId" value={formdata.roleId} onChange={handleChange}>
                    <option value="1">Operatør</option>
                    <option value="2">Superviser</option>
                    <option value="3">Manager</option>
                </select>
                </div>
            )}
            <br />
            <button type="submit">Lagre</button>
        </form>
        </div>
    )
}

export default UserSchema