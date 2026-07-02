import { useState } from "react";
import users from "../data/users";
import SearchBar from "../components/common/SearchBar";
import UsersTable from "../components/tables/UsersTable";

export default function Users() {

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Users
      </h1>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UsersTable users={filteredUsers} />

    </div>
  );
}