import { useState, useEffect } from "react"

export function ScrollToTopButton(){
  const [isVisible, setIsVisible] = useState(false);


  useEffect(() => {

    function showArrow(){
      setIsVisible(window.scrollY > 400);
    }

    window.addEventListener('scroll', showArrow)

    return(() => {
      window.removeEventListener('scroll', showArrow);
    })
  }, [])

  return(
    <>
      {isVisible &&
        <button aria-label="Back to top" className="fixed right-10 bottom-15 bg-slate-900 rounded-full shadow shadow-stone-500 cursor-pointer"  onClick={() => {
          window.scrollTo(0,0)
        }}>
          <img src="/arrow-right-long-solid-full.svg" alt="" className="-rotate-90 p-2 size-10"/>
        </button>
      }
    </>
  )
}