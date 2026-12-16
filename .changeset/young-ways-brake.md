---
"@graphql-typed-document-node/core": minor
---

Add support for typing fragment documents that use fragment arguments ([graphql-spec#1081](https://github.com/graphql/graphql-spec/pull/1081)). Fragment variables are typed separately from operation variables.

- `TypedFragmentDocumentNode<TResult, TFragmentVariables, TOperationVariables>`: a `TypedDocumentNode` that also tracks fragment variables.
- `FragmentVariablesOf<T>`: extracts the fragment variables type. `VariablesOf<T>` continues to return the operation variables.
- `FragmentVariablesDecoration`: the `__fragmentVariables` decoration, exported so it can be used to extend types other than `DocumentNode`.

```ts
const myFragment: TypedFragmentDocumentNode<
  ResultType,
  FragmentVariablesType,
  OperationVariablesType
> = { ... };

type FragmentVariables = FragmentVariablesOf<typeof myFragment>; // FragmentVariablesType
type OperationVariables = VariablesOf<typeof myFragment>; // OperationVariablesType
type Result = ResultOf<typeof myFragment>; // ResultType
```
