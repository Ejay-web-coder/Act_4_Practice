import { useEffect } from "react";

function HomePage() {
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Home</h1>

      <p className="mb-2">
        <b>Conditional Rendering:</b> Shows or hides components based on a condition.
      </p>

      <p className="mb-2">
        <b>useEffect:</b> A React Hook used to perform side effects like updating the
        document title when the component loads.
      </p>

      <p>
        <b>Routing:</b> Uses BrowserRouter, Routes, Route, and Link to navigate between
        pages without reloading the browser.
      </p>
    </div>
  );
}

export default HomePage;
