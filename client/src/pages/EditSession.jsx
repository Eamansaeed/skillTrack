import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateSession } from "../features/sessions/sessionsSlice.js";

const EditSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const session = useSelector((state) =>
    state.sessions.items.find((s) => s._id === id)
  );

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("React");
  const [hours, setHours] = useState(1);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (session) {
      setTitle(session.title);
      setTopic(session.topic);
      setHours(session.hours);
      setCompleted(session.completed);
    }
  }, [session]);

  if (!session) {
    return (
      <div className="page-center">
        <p>Session not found.</p>
      </div>
    );
  }

  const isTitleValid = title.trim().length >= 3;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isTitleValid) return;

    dispatch(
      updateSession({
        id,
        sessionData: { title, topic, hours: Number(hours), completed },
      })
    );
    navigate("/sessions");
  };

  return (
    <div className="page-center">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Edit Session</h2>

        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Topic</label>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="React">React</option>
          <option value="Node">Node</option>
          <option value="Database">Database</option>
          <option value="Other">Other</option>
        </select>

        <label>Hours</label>
        <input
          type="number"
          min="1"
          max="24"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completed
        </label>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isTitleValid}
          >
            Save
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate("/sessions")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSession;