import { type ReactNode } from "react";

export function Container({children, addStyles}: {children: ReactNode, addStyles?: string}){
  return(
    <div className={`max-w-6xl mx-auto px-5 lg:px-10 ${addStyles?? ''}`}>
      {children}
    </div>
  )
}