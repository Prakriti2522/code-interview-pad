import React from "react";

export default function RightPanel({
  input,
  onInputChange,
  output,
  messages,
  chatInput,
  onChatInputChange,
  onSendMessage,
}) {
  return (
    <div style={{ width: "38%", display: "flex", flexDirection: "column", background: "#18181b" }}>
      <div style={{ height: "25%", padding: "10px 15px", borderBottom: "1px solid #333", display: "flex", flexDirection: "column" }}>
        <h4 style={{ margin: "0 0 6px 0", color: "#a1a1aa", fontSize: "13px" }}>Custom Input (stdin):</h4>
        <textarea
          value={input}
          onChange={onInputChange}
          placeholder="Program input yahan likhein..."
          style={{ flex: 1, background: "#27272a", color: "white", border: "1px solid #3f3f46", borderRadius: "4px", padding: "8px", resize: "none", fontFamily: "monospace", fontSize: "13px" }}
        />
      </div>

      <div style={{ height: "35%", padding: "10px 15px", borderBottom: "1px solid #333", overflowY: "auto" }}>
        <h4 style={{ margin: "0 0 6px 0", color: "#a1a1aa", fontSize: "13px" }}>Output Console:</h4>
        <pre style={{ whiteSpace: "pre-wrap", color: "#4ade80", fontSize: "13px", margin: 0 }}>{output}</pre>
      </div>

      <div style={{ height: "40%", padding: "10px 15px", display: "flex", flexDirection: "column" }}>
        <h4 style={{ margin: "0 0 6px 0", color: "#a1a1aa", fontSize: "13px" }}>💬 Room Chat:</h4>
        <div style={{ flex: 1, background: "#27272a", borderRadius: "4px", padding: "8px", overflowY: "auto", marginBottom: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {messages.length === 0 && (
            <span style={{ color: "#71717a", fontSize: "12px" }}>Interviewer ya candidate ko message bhejein...</span>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} style={{ fontSize: "13px" }}>
              <strong style={{ color: "#38bdf8" }}>{msg.sender}</strong>{" "}
              <span style={{ color: "#71717a", fontSize: "11px" }}>({msg.time}):</span>{" "}
              <span>{msg.text}</span>
            </div>
          ))}
        </div>
        <form onSubmit={onSendMessage} style={{ display: "flex", gap: "6px" }}>
          <input
            type="text"
            value={chatInput}
            onChange={onChatInputChange}
            placeholder="Type a message..."
            style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #3f3f46", background: "#27272a", color: "white", fontSize: "13px" }}
          />
          <button
            type="submit"
            style={{ padding: "8px 14px", background: "#38bdf8", color: "#0f172a", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}