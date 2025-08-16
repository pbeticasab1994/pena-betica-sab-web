'use client'
import React from 'react'
export function Field(props:{label:string,name:string,type?:string,required?:boolean,value:string,onChange:(e:any)=>void}){
  const {label,name,type='text',required=false,value,onChange}=props
  return (
    <label className="text-sm">
      <span className="block text-neutral-700 mb-1">{label}{required && <b className="text-emerald-700"> *</b>}</span>
      <input className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        name={name} type={type} required={required} value={value} onChange={onChange}/>
    </label>
  )
}
export function Select(props:{label:string,name:string,value:string,onChange:(e:any)=>void,options:string[]}){
  const {label,name,value,onChange,options}=props
  return (
    <label className="text-sm">
      <span className="block text-neutral-700 mb-1">{label}</span>
      <select className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        name={name} value={value} onChange={onChange}>
        {options.map(o=> <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}
