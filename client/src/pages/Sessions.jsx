import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchSessions,
  addSession,
  deleteSession,
} from "../features/sessions/sessionsSlice.js";
import SessionCard from "../components/SessionCard.jsx";

const Sessions = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.sessions);

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("React");
  const [hours, setHours] = useState(1);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchSessions());
    }
  }, [status, dispatch]);

  const isTitleValid = title.trim().length >= 3;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!isTitleValid) return;

    dispatch(addSession({ title, topic, hours: Number(hours) }));
    setTitle("");
    setTopic("React");
    setHours(1);
  };

  const handleDelete = (id) => {
    dispatch(deleteSession(id));
  };

  return (
    <div className="page">
      <div className="card">
        <h2>My Sessions</h2>

        <form className="add-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Session title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="React">React</option>
            <option value="Node">Node</option>
            <option value="Database">Database</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="number"
            min="1"
            max="24"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isTitleValid}
          >
            Add
          </button>
        </form>

        {status === "loading" && <p>Loading...</p>}
        {status === "failed" && <p className="error-text">{error}</p>}

        {status === "succeeded" && items.length === 0 && (
          <p className="hint">No sessions yet. Add one above.</p>
        )}

        <div className="session-list">
          {items.map((session) => (
            <SessionCard
              key={session._id}
              session={session}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sessions;