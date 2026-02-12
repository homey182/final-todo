import React, { useContext } from "react";
import { todoContext } from "./context/TodoContext";
import axios from "axios";
import { toast } from "react-toastify";

const Read = () => {
  const [notes, setNotes] = useContext(todoContext);

  const render = notes.map((note) => (
    <div key={note._id} className="flex items-end justify-start mt-4 gap-2 ">
      <li className="text-xl p-3 bg-gray-800 rounded ">{note.title}</li>
      <button
        onClick={() => deletHandler(note._id)}
        className="text-xl p-2 bg-red-500 rounded active:scale-"
      >
        delete
      </button>
    </div>
  ));

  async function deletHandler(id) {
    await axios.delete(`http://localhost:3000/api/notes/${id}`);
    toast.error("note deleted ");
  }
  return (
    <div className="w-[40%] relative">
      <h1 className="text-7xl font-thin">
        {" "}
        <span className="text-pink-500">Pending</span> Todos
      </h1>
      <ol>
        {notes.length > 0 ? (
          render
        ) : (
          <span className="text-2xl opacity-25 absolute top-64 right-10  ">Not Pending task yet. </span>
        )}
      </ol>
    </div>
  );
};

export default Read;
