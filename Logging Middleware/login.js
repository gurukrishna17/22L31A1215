import axios from 'axios';

const LOGIN_URL= "http://20.244.56.144/evaluation-service/logs";

async function Logg(stack,level,packageName,message){
    try{
        const body ={stack,level,package:packageName,message};

        const resp=await axios.post(LOGIN_URL,body,{
            headers:{ "Content-Type":"application/json"}
        });
        console.log("Logg sent:",resp.data);
    } catch (error){
        console.error("Failed to send Logg:",error.message);
    }
}

export default Logg;