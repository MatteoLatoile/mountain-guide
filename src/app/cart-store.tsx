"use client";
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
export type Item={slug:string;date:string;count:number};
type Cart={items:Item[];ready:boolean;add:(i:Item)=>void;remove:(i:Item)=>void;update:(i:Item,n:number)=>void;clear:()=>void};
const C=createContext<Cart|null>(null);const same=(a:Item,b:Item)=>a.slug===b.slug&&a.date===b.date;
export function CartProvider({children}:{children:ReactNode}){const [items,S]=useState<Item[]>([]);const [ready,R]=useState(false);useEffect(()=>{try{const x=JSON.parse(localStorage.getItem('altitude-cart-v5')||'[]');if(Array.isArray(x))S(x.filter(i=>typeof i.slug==='string'&&typeof i.date==='string'&&Number.isInteger(i.count)&&i.count>=1&&i.count<=8));}catch{}R(true)},[]);useEffect(()=>{if(ready)try{localStorage.setItem('altitude-cart-v5',JSON.stringify(items))}catch{}},[items,ready]);return <C.Provider value={{items,ready,add:i=>S(old=>old.some(x=>same(x,i))?old.map(x=>same(x,i)?{...x,count:Math.min(8,x.count+i.count)}:x):[...old,i]),remove:i=>S(old=>old.filter(x=>!same(x,i))),update:(i,n)=>S(old=>old.map(x=>same(x,i)?{...x,count:Math.max(1,Math.min(8,n))}:x)),clear:()=>S([])}}>{children}</C.Provider>}
export function useCart(){const c=useContext(C);if(!c)throw Error('CartProvider missing');return c}
