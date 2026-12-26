import { Container } from "../components/ui/Container";
import { dishes } from "../dishes";

export function Credits(){
  return(
    <Container addStyles="py-10 lg:py-20 flex flex-col gap-8">
      <p className="text-amber-600 uppercase">credits</p>

      <div className="font-serif text-5xl">
        <span className="text-slate-900">The photos on </span>
        <span className="text-amber-600 italic">this site.</span>
      </div>

      <p className="max-w-xl text-stone-500">
        Tabliya is a fictional restaurant, but the food is real. Every dish photo comes from Pexels, Pixabay or Wikimedia Commons under a free licence, and each one is credited below the person who shot it.
      </p>

      <div className="grid grid-cols-3 divide-x divide-stone-300 border-y border-stone-300">
        <div className="flex flex-col gap-y-2 py-3">
          <span className="text-stone-500 uppercase text-xs">photos</span>
          <span className="text-slate-900 font-serif text-lg">21 dishes</span>
        </div>

        <div className="flex flex-col gap-y-2 pl-8 py-3">
          <span className="text-stone-500 uppercase text-xs">sources</span>
          <span className="text-slate-900 font-serif text-lg">Pexels, Pixabay, Commons</span>
        </div>

        <div className="flex flex-col gap-y-2 pl-8 py-3">
          <span className="text-stone-500 uppercase text-xs">licences</span>
          <span className="text-slate-900 font-serif text-lg">2 need attribution</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 my-5">
        {dishes.map((dish) => {
          return(
            <div key={dish.id} className="rounded-xl bg-white overflow-hidden h-full flex flex-col border border-stone-200">
              <img src={dish.image} alt={dish.nameEn} className="w-full rounded-t-xl object-cover aspect-4/3"/>

              <div className="px-5 bg-white bottom-0 rounded-b-xl w-full pb-8 flex-1">
                <div className="flex gap-2 py-3">
                  <span className="font-serif text-slate-900">{dish.nameEn}</span>
                  <span className="font-arabic text-stone-500">{dish.nameAr}</span>
                </div>

                <div>
                  <span className="text-stone-500">Photo: </span>
                  <span className="text-slate-900">{dish.credit.author}</span>
                </div>

                <div>
                  <p className="text-slate-900">
                    <a href={dish.credit.licenceUrl} className="underline">{dish.credit.licence}</a> &middot; <a href={dish.credit.source} className="underline">photo page</a>
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="border border-stone-200 rounded-2xl bg-white p-8 mt-5 flex flex-col gap-2">
        <span className="text-slate-900 text-xl font-serif">How the licences work</span>
        <span className="text-stone-600 max-w-3xl">
          Pexels and Pixabay photos are free to use without attribution, and we credit then anyway. The two Wikimedia Commons photos are licensed CC BY-SA 4.0, which means the photographer must be named and the licence linked, which is what the badges above mark.
        </span>
      </div>

    </Container>
  )
}