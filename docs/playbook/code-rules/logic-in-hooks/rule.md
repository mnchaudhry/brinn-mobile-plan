---
level: default
---

# Logic lives in `use-*.ts` hooks

State, effects, mutations, forms and event handlers live in a colocated `use-<name>.ts`. A component only renders what the hook returns. At most one hook call per component. Hooks take one object parameter and name their values before returning them.

## Bad

```ts
// sign-in-form/index.tsx
export const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => { track("sign_in_viewed"); }, []);
  return <form>{/* ... */}</form>;
};
```

## Good

```ts
// sign-in-form/use-sign-in.ts
export const useSignIn = ({ next }: { next: string }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => { track("sign_in_viewed"); }, []);
  return { email, setEmail, loading };
};

// sign-in-form/index.tsx
export const SignInForm = ({ next }: SignInFormProps) => {
  const { email, setEmail, loading } = useSignIn({ next });
  return <form>{/* ... */}</form>;
};
```

Why: Components stay easy to review, and logic can be tested without rendering.
