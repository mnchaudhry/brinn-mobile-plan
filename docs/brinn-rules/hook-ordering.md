# Custom Hook Member Order

Inside every custom hook (`use-[name].ts`), sort members in this order unless a different order is clearly required (e.g. a `useEffect` must run before a derived value is computed — document why).

```ts
export const useFeature = () => {
  // 1. variables — refs, constants local to the hook
  const id = useId();

  // 2. memos — useMemo
  const filtered = useMemo(() => items.filter(…), [items]);

  // 3. states — useState, useReducer
  const [open, setOpen] = useState(false);

  // 4. functions — plain helpers defined inside the hook (not callbacks)
  const formatLabel = (v: string) => …;

  // 5. callbacks — useCallback
  const handleClick = useCallback(() => { … }, [deps]);

  // 6. effects — useEffect, useLayoutEffect
  useEffect(() => { … }, [deps]);

  // 7. return
  return { open, handleClick, filtered };
};
```

## Notes

- Keep hooks focused — one responsibility per hook (SRP)
- Extract to `use-[subfeature].ts` when a hook grows past ~80 lines or handles unrelated concerns
- Colocate hooks with their feature (`features/[feature]/use-[feature].ts`), not in a global `hooks/` dump, unless truly cross-feature
