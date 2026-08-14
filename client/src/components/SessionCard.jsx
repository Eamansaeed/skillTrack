import { Link } from "react-router-dom";

const SessionCard = ({ session, onDelete }) => {
  return (
    <div className={`session-card ${session.completed ? "completed" : ""}`}>
      <div className="session-info">
        <h3>{session.title}</h3>
        <div className="session-meta">
          <span className="badge">{session.topic}</span>
          <span>{session.hours} hours</span>
          <span>{session.completed ? "Completed" : "Pending"}</span>
        </div>
      </div>
      <div className="session-actions">
        <Link to={`/sessions/${session._id}/edit`} className="link-btn">
          Edit
        </Link>
        <button className="link-btn danger" onClick={() => onDelete(session._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default SessionCard;