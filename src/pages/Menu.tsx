import { Container } from "../components/ui/Container";
import { categories, dishes } from "../dishes";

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

      <div className="flex flex-wrap gap-4">
        {categories.map((category) => {
          return(
            <a href={`#${category.id}`} key={category.id} className="border border-stone-300 px-3 py-1 text-slate-900 rounded-full bg-white hover:bg-slate-900 hover:text-white focus-visible:bg-slate-900 focus-visible:text-white focus-visible:outline-none">
              {category.labelEn}
            </a>
          )
        })}
      </div>

      <hr className="border-stone-200"/>

      <div>
        {categories.map((category) => {
          return(
            <div id={category.id} key={category.id} className="mb-16 scroll-mt-20">
              <div className="flex gap-2 items-end">
                <span className="text-2xl font-serif text-slate-900">{category.labelEn}</span>
                <span className="text-stone-600 font-arabic text-xs" lang="ar">{category.labelAr}</span>
              </div>

              <hr className="border-stone-200 my-5"/>

              <div className="grid md:grid-cols-2 gap-x-20">
                {dishes.filter((dish) => dish.category === category.id).map((dish) => {
                  return(
                    <div key={dish.id} className="flex gap-3 py-5 border-b border-b-stone-200">
                      <img src={dish.image} alt="" loading="lazy" className="rounded-2xl size-19 object-cover flex-none"/>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap gap-x-2 gap-y-1 items-end">
                          <span className="text-lg text-slate-900 font-serif">{dish.nameEn}</span>
                          <span className="text-sm text-stone-600 font-arabic" lang="ar">{dish.nameAr}</span>
                        </div>

                        <p className="text-stone-600 my-2 text-xs line-clamp-2">{dish.descriptionEn}</p>
                      </div>

                      <p className="font-serif text-slate-900 text-lg whitespace-nowrap">EGP {dish.price}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </Container>
  )
}