import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

type Note = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

type NoteCardProps = {
  note: Note;
};

const NoteCard = ({ note }: NoteCardProps) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?",
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/notes/${note._id}`);
      window.location.reload();
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Failed to delete note. Please try again.");
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/notes/${note._id}`, {
        title: note.title,
        content: note.content,
      });
      navigate(`/note/${note._id}`);
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="bg-base-100 card hover:shadow-lg transition-al duration-200 border-t-4 border-solid border-[#00FF9D] opacity-90 hover:opacity-100"
    >
      <div className="card-body">
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="btn btn-ghost btn-xs text-base-content"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                void handleUpdate();
              }}
            >
              <PenSquareIcon />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-xs text-error"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                void handleDelete();
              }}
            >
              <Trash2Icon />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
