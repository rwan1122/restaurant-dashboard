export function Logo({bg = 'light'}: {bg?: 'dark' | 'light'}){
  return(
    <div className='px-3 py-2 flex gap-1.5 items-center font-bold'>
      <div className='bg-amber-400 rounded-lg px-3 py-1 text-slate-900 cursor-pointer font-serif'>T</div>
      <div className="flex flex-col">
        <p className={`tracking-wider self-start font-serif ${bg === 'dark'? 'text-white':'text-slate-900'}`}>Tabliya</p>
        <p className="text-xs text-stone-400 self-end font-arabic">طبلية</p>
      </div>
    </div>
  )
}