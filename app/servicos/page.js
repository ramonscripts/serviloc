export default function Servicos() {
  return (
  <>
  <div className="max-w-md mx-auto p-6 mt-10">
  <h1 className="text-3xl font-bold">Página de Serviços</h1>
  <p>Bem vindo á nossa página de serviços!</p>
  <br/>
  <p>selecione uma opção:</p>
  
  <div className="flex gap-4">
  <button className="bg-blue-500 text-white px-4 py-3 mr-4 rounded text-center">solicitar um serviço</button>
  <button className="bg-blue-500 text-white px-6 py-3 rounded text-center">Ver serviços</button>
  </div>
  </div>  
  </>
)
}