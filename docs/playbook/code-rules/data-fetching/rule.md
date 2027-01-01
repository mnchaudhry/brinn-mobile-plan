---
level: default
---

# Server data goes through shared query options

Read server data with React Query hooks built from shared `queryOptions` factories. Query keys come from one hierarchical key factory, never literal arrays in features. Reads live in `hooks/queries/use-*.ts` and writes in `hooks/mutations/use-*.ts`. Writes always use `useMutation` and invalidate through shared helpers. Never call `fetch` by hand in a feature, and never put server data in client state.

## Bad

```ts
const [users, setUsers] = useState<User[]>([]);
useEffect(() => { fetch("/api/users").then((r) => r.json()).then(setUsers); }, []);
queryClient.invalidateQueries({ queryKey: ["users", "list"] });
```

## Good

```ts
// lib/query/options/users.ts
export const usersQueryOptions = () => queryOptions({ queryKey: queryKeys.users.list(), queryFn: fetchUsers, staleTime: 60_000 });

// hooks/queries/use-users.ts
export const useUsers = () => useQuery(usersQueryOptions());

// after a write
invalidateUsers(queryClient);
```

Why: One cache, one key shape, and no duplicate requests or stale screens.
