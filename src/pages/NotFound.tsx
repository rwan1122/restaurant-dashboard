import { Container } from "../components/ui/Container";

export function NotFound(){
  return(
    <Container addStyles="flex flex-col justify-center items-center h-100">
      <h1 className="text-4xl text-slate-900">404</h1>
      <p className="text-xl text-slate-700">Not Found</p>

      <a href="/" className="border border-stone-200 rounded-full px-4 py-2 mt-5 bg-white">Go home</a>
    </Container>
  )
}