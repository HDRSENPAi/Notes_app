/* eslint-disable react-hooks/rules-of-hooks */
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import RateLimitedUI from "../components/RateLimitedUI";
import axios from "axios";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import api from "../lib/axios";

export interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

const homePage = () => {
  const [isRateLimited, setIsRateLimited] = useState<boolean>(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        console.log("Fetched notes:", res.data);
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error: unknown) {
        console.log("Error fetching notes.");
        if (axios.isAxiosError(error) && error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Error fetching notes.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimited && <RateLimitedUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-primary py-10">Loading notes...</div>
        )}
        {notes.length > 0 && !isRateLimited ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        ) : (
          <div className="text-center bg-black rounded-[15px] w-fit m-auto p-4 text-primary font-semibold">
            No notes available. Create a new note to get started!
          </div>
        )}
      </div>
    </div>
  );
};

export default homePage;
