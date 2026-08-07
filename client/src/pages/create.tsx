import axios from "axios";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";
import React from "react";

const Create = () => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  const titleInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      setError("Please fill in both title and content.");
      return;
    }

    setError("");
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    try {
      await api.post("/notes", {
        title: trimmedTitle,
        content: trimmedContent,
      });
      toast.success("Note created successfully!");
      navigate("/");
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 429) {
        toast.error("Slow down! You're creating notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to create note. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6 hover:bg-primary">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>
              {error && (
                <div className="alert alert-error mb-4 shadow-sm">
                  <span>{error}</span>
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4">
                  <label className="label block mb-1">
                    <span className="label-text text-white">Title</span>
                  </label>
                  <input
                    type="text"
                    ref={titleInputRef}
                    placeholder="Enter note title"
                    className="input input-bordered w-full"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (error) setError("");
                    }}
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label block mb-1">
                    <span className="label-text text-white">Content</span>
                  </label>
                  <textarea
                    placeholder="Enter note content"
                    className="textarea textarea-bordered w-full h-32 resize-none"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;
