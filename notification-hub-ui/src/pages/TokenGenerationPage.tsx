import { useState } from "react";
import agent from "../api/agent";
import { useNavigate } from 'react-router-dom';
import type { CreateTokenCommand } from "../types/TokenDto";
import { tokenApi } from "../api/tokenApi";

function TokenGenerationPage(){

    const [name, setName] = useState('');
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

    const handleSubmit = async (e: React.SyntheticEvent) => {

        e.preventDefault();
        setLoading(true);
        setMessage(null);

        const command: CreateTokenCommand = {
            name
        };
        
        try {
            const data = await tokenApi.getDevToken(name);

            localStorage.setItem('token', data.token);

            setMessage({text: `Successfully created token for : ${name}`, isError: false});
            setName('');
            console.error(data);

            navigate('/');
        }
        catch(err){
            console.error(err);
            setMessage({text: `Failed to create token for : ${name}`, isError: true})
        }
        finally{
            setLoading(false);
        }
    }
    

    return(
        <div>
            <h1>Token Creation Page!</h1>
            {message && (
                <div>
                    {message.text}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Input name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required></input>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Processing...' : 'Create Token'}
                </button>
            </form>
        </div>
    )
};

export default TokenGenerationPage;