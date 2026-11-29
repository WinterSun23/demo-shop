/** Just enough typing for the editor without extra packages. */
declare const __ENVIRONMENTS__: Record<string, string>;
declare module "react" {
  export function useState<T>(initial: T): [T, (next: T | ((old: T) => T)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: unknown[]): void;
}
declare module "react/jsx-runtime";
declare module "react-dom/client";
declare module "*.css";
declare namespace JSX {
  interface IntrinsicElements {
    [element: string]: any;
  }
  interface IntrinsicAttributes {
    key?: string | number;
  }
  interface ElementChildrenAttribute {
    children: {};
  }
}
