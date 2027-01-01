---
level: default
---

# Hook members follow a fixed order

Inside a custom hook, order members as: variables, memos, state, plain functions, callbacks, effects, return. Keep a hook to one responsibility and split it once it passes about 80 lines. Deviate only when an effect must run before a derived value, and say why.

## Bad

```ts
export const useFilters = () => {
  useEffect(() => { track("opened"); }, []);
  const handleClear = useCallback(() => setOpen(false), []);
  const [open, setOpen] = useState(false);
  return { open, handleClear };
};
```

## Good

```ts
export const useFilters = () => {
  const id = useId();                              // variables
  const visible = useMemo(() => filter(items), []); // memos
  const [open, setOpen] = useState(false);          // state
  const handleClear = useCallback(() => setOpen(false), []); // callbacks
  useEffect(() => { track("opened"); }, []);        // effects
  return { id, visible, open, handleClear };        // return
};
```

Why: Every hook reads the same way, so a reviewer knows where to look.
