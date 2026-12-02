import type { DocumentNode } from "graphql";

export interface DocumentTypeDecoration<TResult, TVariables> {
  /**
   * This type is used to ensure that the variables you pass in to the query are assignable to Variables
   * and that the Result is assignable to whatever you pass your result to. The method is never actually
   * implemented, but the type is valid because we list it as optional
   */
  __apiType?: (variables: TVariables) => TResult;
}

export interface FragmentVariablesDecoration<TFragmentVariables> {
  /**
   * This type is used to ensure that the fragment variables you pass in to the fragment are assignable to
   * FragmentVariables. The method is never actually implemented, but the type is valid because we list it
   * as optional
   */
  __fragmentVariables?: (fragmentVariables: TFragmentVariables) => void;
};

export interface TypedDocumentNode<
  TResult = { [key: string]: any },
  TVariables = { [key: string]: any }
> extends DocumentNode,
    DocumentTypeDecoration<TResult, TVariables> {}

/**
 * A TypedDocumentNode for fragment documents that also tracks fragment variables.
 *
 * Fragment variables are defined on the fragment and provided as arguments to fragment spreads.
 * Operation variables are provided to the operation that includes the fragment. Tracking them
 * separately allows each to be typed independently.
 * @example
 * const myFragment = { ... }; // TypedFragmentDocumentNode<R, F, V>
 * type ResultType = ResultOf<typeof myFragment>; // Now it's R
 * type FragmentVariablesType = FragmentVariablesOf<typeof myFragment>; // Now it's F
 * type VariablesType = VariablesOf<typeof myFragment>; // Now it's V
 */
export type TypedFragmentDocumentNode<
  TResult = { [key: string]: any },
  TFragmentVariables = { [key: string]: any },
  TOperationVariables = { [key: string]: never },
> = TypedDocumentNode<TResult, TOperationVariables> &
  FragmentVariablesDecoration<TFragmentVariables>;

/**
 * Helper for extracting a TypeScript type for operation result from a TypedDocumentNode and TypedDocumentString.
 * @example
 * const myQuery = { ... }; // TypedDocumentNode<R, V>
 * type ResultType = ResultOf<typeof myQuery>; // Now it's R
 */
export type ResultOf<T> = T extends DocumentTypeDecoration<
  infer ResultType,
  infer VariablesType
>
  ? ResultType
  : never;

/**
 * Helper for extracting a TypeScript type for operation variables from a TypedDocumentNode and TypedDocumentString.
 * For a TypedFragmentDocumentNode, this returns the operation variables. Use FragmentVariablesOf to get the fragment variables.
 * @example
 * const myQuery = { ... }; // TypedDocumentNode<R, V>
 * type VariablesType = VariablesOf<typeof myQuery>; // Now it's V
 */
export type VariablesOf<T> = T extends DocumentTypeDecoration<
  infer ResultType,
  infer VariablesType
>
  ? VariablesType
  : never;

/**
 * Helper for extracting a TypeScript type for fragment variables from a TypedFragmentDocumentNode.
 * Use VariablesOf to get the operation variables.
 * @example
 * const myFragment = { ... }; // TypedFragmentDocumentNode<R, F, V>
 * type FragmentVariablesType = FragmentVariablesOf<typeof myFragment>; // Now it's F
 */
export type FragmentVariablesOf<T> = T extends FragmentVariablesDecoration<
  infer VariablesType
> 
  ? VariablesType 
  : never;
