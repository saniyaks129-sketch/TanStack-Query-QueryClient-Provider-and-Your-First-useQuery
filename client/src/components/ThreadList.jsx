import { useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";

export default function ThreadList() {
  const { data: threads, isPending, isError, error } = useQuery({
    queryKey: ["threads"],
    queryFn: getThreads,
  });

  if (isPending) {
    return <p>Loading threads…</p>;
  }

  if (isError) {
    return <p>Error: {error.message || "Failed to fetch threads"}</p>;
  }

  return (
    <div className="thread-list">
      <h2>Threads</h2>
      <ul>
        {threads.map((thread) => (
          <li key={thread.id}>
            <h3>{thread.title}</h3>
            <p>{thread.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}