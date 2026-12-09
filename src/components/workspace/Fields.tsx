import { cloneElement, isValidElement, useId, type ReactNode, type SelectHTMLAttributes } from 'react';
export function Field({label,children}:{label:string;children:ReactNode}) {
 const id=useId();
 return <div className="grid min-w-0 gap-2 text-sm font-medium"><label htmlFor={id}>{label}</label>{isValidElement<{id?:string}>(children)?cloneElement(children,{id}):children}</div>;
}
export function FieldSelect(props:SelectHTMLAttributes<HTMLSelectElement>) {return <select {...props} className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"/>;}
