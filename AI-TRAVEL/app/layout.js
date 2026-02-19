export const metadata = {
  title: "WanderAI – AI Travel Itinerary Planner",
  description: "Generate hyper-local, day-by-day travel itineraries for any city in the world using AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
