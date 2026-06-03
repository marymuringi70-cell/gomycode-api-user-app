import UserList from "./components/UserList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">
        Users Directory
      </h1>

      <UserList />
    </div>
  );
}

export default App;