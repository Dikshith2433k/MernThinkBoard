import { PenSquareIcon, Trash2 } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import {formatDate} from "../lib/utils.js"
import api from "../lib/axios.js";
import toast from "react-hot-toast";

const NoteCard = ({ note,setnotes }) => {
  const handleDelete=async (e,id)=>{
    e.preventDefault();
    if(!window.confirm("Are you sure you want to delete it ?")) return;
      try{
        await api.delete(`/notes/${id}`);
        setnotes((prev)=>prev.filter(note=>note._id !== id));
        toast.success("Note deleted Successfully");
      }
      catch(error){
        console.log(error," Failed to delete the Note");
        toast.error("Failed to delete the Note");
      }
  }
  return (
    <Link
      to={`/note/${note._id}`}
      className="card bg-base-100 hover:shadow-lg transition-all duration-200 
      border-t-4 border-solid border-[#00FF9D] ">
        <div className="card-body text-base-content">
            <h3>{note.title}</h3>
            <p className="text-base-content/70 line-clamp-3">{note.content}</p>
            <div className="card-actions justify-between items-center mt-4">
                <span className="text-sm text-base-content/60">
                    {formatDate(new Date(note.createdAt))}
                </span>
                <div className="flex items-center gap-1">
                    <PenSquareIcon className="size-4"/>
                    <button className="btn btn-ghost btn-xs text-error" onClick={(e)=>handleDelete(e,note._id)}>
                        <Trash2 className="size-4"/>
                    </button>
                </div>
            </div>
        </div> 
    </Link>
  );
};

export default NoteCard;
