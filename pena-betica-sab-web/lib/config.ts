export const CONFIG = {
  nombre: "Peña Bética de Sant Andreu de la Barca",
  cif: "G-60282993",
  domicilio: "Sant Andreu de la Barca (Barcelona)",
  email: "pbeticasab@gmail.com",
  whatsapp: "+34 600 000 000",
  pagos: {
    modo: "manual", // "manual" por ahora. Cambiar a "transferencia_bizum" cuando tengáis datos
    iban: "",        // EJ: "ES12 3456 7890 1234 5678 9012"
    bizum: "",       // EJ: "XXXXXXXXX"
    concepto: "Cuota temporada 25/26 - Nombre y Apellidos"
  },
  cuotas: { adulto_alta: 30, renovacion: 25, infantil_senior_alta: 15 }
} as const
