export default function Home({ setPage }) {
  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-blue-600">
        Welcome to our home 
      </h1>

      <button
        onClick={() => setPage("login")}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Logout
      </button>
    </div>
  );
}