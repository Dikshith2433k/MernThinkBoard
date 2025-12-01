import React, { useEffect } from 'react'
import Navbar from '../components.jsx/Navbar'
import RateLimitedUI from '../components.jsx/RateLimitedUI';
import { useState } from 'react';
import api from '../lib/axios';
import toast from "react-hot-toast";
import NoteCard from '../components.jsx/NoteCard';
import NotesNotFound from '../components.jsx/NotesNotFound.jsx';

const HomePage = () => {
  const [rateLimited,setRateLimited]=useState(false);
  const [notes,setNotes]=useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    const fetchNotes=async ()=>{
      try{
        const res=await api.get("/notes");
        console.log(res.data);
        setNotes(res.data);
        setRateLimited(false);
      }
      catch(error){
        console.log("Error Fetching notes",error);
        if(error.response?.status===429)
        {
          setRateLimited(true);
        }
        else
        {
            toast.error("Failed to load Notes");
        }
      }finally{
        setLoading(false);
      }
    }

    fetchNotes();
  },[]);

  return (
    <div className='min-h-screen'>
        <Navbar/>
        {rateLimited && <RateLimitedUI/>}
        <div className='max-w-7xl mx-auto p-4 mt-6'>
          {loading && <div className='text-center text-primary py-10'>Loading notes ....</div>}
          {!loading && notes.length===0 && !rateLimited && <NotesNotFound/>}
          {notes.length>0 && !rateLimited && (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {notes.map((note)=>(
                <NoteCard key={note._id} note={note} setnotes={setNotes}/>
              ))}
            </div>
          )}
        </div>
    </div>
  )
}

export default HomePage
