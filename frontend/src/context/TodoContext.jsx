import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const todoContext = createContext(null);
const TodoContext = (props) => {
  const [notes, setNotes] = useState([]);

  async function fectchNotes() {
    const data = await axios.get("http://localhost:3000/api/notes/");
    setNotes(data.data.notes);
  }

  useEffect(() => {
    fectchNotes();
  }, [notes]);

  return (
    <todoContext.Provider value={[notes, setNotes]}>
      {props.children}
    </todoContext.Provider>
  );
};

export default TodoContext;
