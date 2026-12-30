import { Container } from "../components/ui/Container";
import { dishes, type DishCredit } from "../dishes";

const heroCredit : DishCredit = {
    author: "Dina Said",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg",
    
  }


function attPhoto(licence: string){
  return licence.includes('CC BY');
}

function num(){
  let creditedDishes = dishes.filter((dish) => attPhoto(dish.credit.licence)).length;

  if(attPhoto(heroCredit.licence)){
    creditedDishes++
  }

  return(creditedDishes);
}


export function Credits(){
  return(
    <Container addStyles="py-10 lg:py-20 flex flex-col gap-8">
      <p className="text-amber-600 uppercase">credits</p>

      <h1 className="font-serif text-5xl">
        <span className="text-slate-900">The photos on </span>
        <span className="text-amber-600 italic">this site.</span>
      </h1>

      <p className="max-w-xl text-stone-600">
        Tabliya is a fictional restaurant, but the food is real. Every dish photo comes from Pexels, Pixabay or Wikimedia Commons under a free licence, and each one is credited below the person who shot it.
      </p>

      <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0 divide-stone-300 border-y border-stone-300">
        <div className="flex flex-col gap-y-2 py-3">
          <span className="text-stone-600 uppercase text-xs">photos</span>
          <span className="text-slate-900 font-serif text-lg">{dishes.length} dishes</span>
        </div>

        <div className="flex flex-col gap-y-2 md:pl-8 py-3">
          <span className="text-stone-600 uppercase text-xs">sources</span>
          <span className="text-slate-900 font-serif text-lg">Pexels, Pixabay, Commons</span>
        </div>

        <div className="flex flex-col gap-y-2 md:pl-8 py-3">
          <span className="text-stone-600 uppercase text-xs">licences</span>
          <span className="text-slate-900 font-serif text-lg">{num()} need attribution</span>
        </div>
      </div>


      {/* hero credit */}
      <div className="border border-stone-200 rounded-2xl bg-white p-5 lg:p-8 mt-5 flex flex-col gap-2 max-w-3xl">
        <span className="text-slate-900 text-xl font-serif">The photo on the home page credit</span>

        <div className="text-sm">
          <span className="text-stone-600">Photo: </span>
          <span className="text-slate-900">{heroCredit.author}</span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <p className="text-slate-900">
            <a href={heroCredit.licenceUrl} target="_blank" rel="noreferrer" className="underline">{heroCredit.licence}</a> &middot; <a href={heroCredit.source} target="_blank" rel="noreferrer" className="underline">photo page</a>
          </p>

          {attPhoto(heroCredit.licence) && 
            <p className="border border-amber-600 rounded-full px-2 py-0.5 bg-amber-100">
              attribution required
            </p>
          }
        </div>
      </div>

      {/* dishes credit */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-5">
        {dishes.map((dish) => {
          return(
            <div key={dish.id} className="rounded-xl bg-white overflow-hidden h-full flex flex-col border border-stone-200">
              <img src={dish.image} alt={dish.nameEn} loading="lazy" className="w-full rounded-t-xl object-cover aspect-4/3"/>

              <div className="px-5 pb-5 bg-white rounded-b-xl w-full flex-1">
                <div className="flex flex-wrap gap-2 py-3">
                  <span className="font-serif text-slate-900">{dish.nameEn}</span>
                  <span className="font-arabic text-stone-600" lang="ar">{dish.nameAr}</span>
                </div>

                <div className="text-sm">
                  <span className="text-stone-600">Photo: </span>
                  <span className="text-slate-900">{dish.credit.author}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <p className="text-slate-900">
                    <a href={dish.credit.licenceUrl} target="_blank" rel="noreferrer" className="underline">{dish.credit.licence}</a> &middot; <a href={dish.credit.source} target="_blank" rel="noreferrer" className="underline">photo page</a>
                  </p>

                  {attPhoto(dish.credit.licence) && 
                    <p className="border border-amber-600 rounded-full px-2 py-0.5 bg-amber-100">
                      attribution required
                    </p>
                  }
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="border border-stone-200 rounded-2xl bg-white p-8 mt-5 flex flex-col gap-2">
        <span className="text-slate-900 text-xl font-serif">How the licences work</span>
        <span className="text-stone-600 max-w-3xl">
          Pexels and Pixabay photos are free to use without attribution, and we credit them anyway. The {num()} Wikimedia Commons photos are licensed CC BY-SA 4.0, which means the photographer must be named and the licence linked, which is what the badges above mark.
        </span>
      </div>

    </Container>
  )
}