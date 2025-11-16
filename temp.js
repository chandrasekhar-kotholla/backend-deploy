// Simple mock data and a helper that creates a bot response
const sessions = [
  { id: 1, title: "General", messages: [
      { id: 1, role: "bot", text: "Welcome to the General chat!" }
    ]
  },
  { id: 2, title: "Project Help", messages: [] }
];

function botResponse(userMessage) {
  // Basic deterministic "mock AI" response
  const answer = `Echo: ${userMessage}`;
  // Example of structured data the frontend TableResponse can render
  const table = [
    { key: "Message Length", value: String(userMessage.length) },
    { key: "Words", value: String(userMessage.trim().split(/\s+/).filter(Boolean).length) }
  ];

  return { answer, table };
}

module.exports = { sessions, botResponse };
