// Cuando activemos almacenamiento/Email/PDF, procesaremos aquí el POST del formulario
export async function POST(){
  return new Response(JSON.stringify({ok:true}), {status:200})
}
