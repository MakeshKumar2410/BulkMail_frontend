import { useState } from "react";
import axios from "axios";

function BulkMailForm() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [emails, setEmails] = useState("");
  const [message, setMessage] = useState("");

  const sendMail = async () => {
    if (!subject || !body || !emails) {
      setMessage("❌ All fields are required");
      return;
    }

    try {
      const recipients = emails.split(",").map(e => e.trim());

      const res = await axios.post(
        "https://bulkmail-backend-a5k3.onrender.com/api/send-mail",
        { subject, body, recipients }
      );

      setMessage("✅ " + res.data.message);
    } catch (error) {
      setMessage("❌ Mail sending failed");
    }
  };

  return (
    <div className="container">
      <h2>Bulk Mail Sender</h2>

      <input
        type="text"
        placeholder="Email Subject"
        onChange={e => setSubject(e.target.value)}
      />

      <textarea
        placeholder="Email Body"
        rows="5"
        onChange={e => setBody(e.target.value)}
      />

      <textarea
        placeholder="Recipients (comma separated)"
        rows="3"
        onChange={e => setEmails(e.target.value)}
      />

      <button onClick={sendMail}>Send Mail</button>

      <p className="msg">{message}</p>
    </div>
  );
}

export default BulkMailForm;
