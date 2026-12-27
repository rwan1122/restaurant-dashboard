import { Container } from "../components/ui/Container";
import { categories, dishesByCategory } from "../dishes";

export function Menu(){
  return(
    <Container addStyles="py-10 lg:py-20 flex flex-col gap-8">
      <p className="uppercase text-amber-600">menu</p>

      <h1 className="font-serif text-5xl">
        <span className="text-slate-900">Everything, </span>
        <span className="text-amber-600 italic">one tray.</span>
      </h1>

      <p className="max-w-2xl text-stone-600">
        Everything is cooked the way it is made at home, and served on one big round tray in the middle of the table. Prices in EGP.
      </p>

      <div className="flex gap-4">
        {categories.map((category) => {
          return(
            <div className="border border-stone-300 px-3 py-1 text-slate-900 rounded-full bg-white">
              {category.labelEn}
            </div>
          )
        })}
      </div>

      <hr className="border-stone-200"/>

      <div>
        {categories.map((category) => {
          return(
            <>
              <div className="flex gap-2 items-end">
                <span className="text-xl font-serif text-slate-900">{category.labelEn}</span>
                <span className="text-stone-500 font-arabic text-xs">{category.labelAr}</span>
              </div>

              <hr className="border-stone-200 my-3"/>

              <div>
                
              </div>
            </>
          )
        })}
      </div>
    </Container>
  )
}