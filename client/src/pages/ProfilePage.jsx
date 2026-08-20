import { useEffect, useState } from "react";
import api from "../services/api";

function ProfilePage(){

    const [profile, setProfile]=useState(null);
    
    useEffect(()=>{
        const fetchProfile=async()=>{
            try{
            const response=await api.get("/profile");
            setProfile(response.data);
        } catch(error){
            console.log(error);
        }
        };
        fetchProfile();
    }, []);

    return (
        <div>
            <h1>Profile</h1>
            <pre>
                {JSON.stringify(profile,null,2)}
            </pre>
        </div>
    );
}