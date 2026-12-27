/* Visa por investigar, forma de solicitud, requisitos, documentos y fuente, por destino y motivo.
   Guías generales, revisadas en diciembre de 2026: vuelve a confirmarlas en cada fuente oficial. */
window.MYSrutas = {
 "eeuu": {
  "nombre": "Estados Unidos",
  "turismo": {
   "visa": "B1/B2, visitante",
   "como": "Formulario DS-⁠160 y cita en la embajada o consulado",
   "pesa": "Tu arraigo: trabajo, familia, estudios o negocio en tu país",
   "cita": 1,
   "req": [
    "Pasaporte vigente seis meses más allá de tu estancia",
    "Viaje temporal, con regreso claro",
    "Medios para pagar el viaje",
    "Entrevista en tu país de residencia o nacionalidad"
   ],
   "docs": [
    "Pasaporte",
    "Confirmación del formulario DS-⁠160",
    "Recibo de la tarifa consular",
    "Fotografía reciente",
    "Constancia de empleo, estudios o negocio",
    "Estados de cuenta"
   ],
   "fuente": [
    "travel.state.gov",
    "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"
   ]
  },
  "estudio": {
   "visa": "F-⁠1, estudiante",
   "como": "Pago SEVIS (I-⁠901), formulario DS-⁠160 y cita consular",
   "pesa": "Formulario I-⁠20 emitido por tu escuela",
   "cita": 1,
   "req": [
    "Admisión en una escuela autorizada por SEVP",
    "Cuota SEVIS I-⁠901 pagada",
    "Fondos para estudios y manutención",
    "Intención de salir al terminar"
   ],
   "docs": [
    "Pasaporte",
    "Formulario I-⁠20 de tu escuela",
    "Recibo de la cuota SEVIS",
    "Confirmación del formulario DS-⁠160",
    "Títulos y notas de estudios",
    "Prueba de fondos"
   ],
   "fuente": [
    "travel.state.gov",
    "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html"
   ]
  },
  "trabajo": {
   "visa": "H-⁠2A o H-⁠2B, trabajo temporal",
   "como": "Petición I-⁠129 aprobada a tu empleador y luego DS-⁠160",
   "pesa": "Oferta real de un empleador autorizado. Nadie debe cobrarte por ella",
   "cita": 1,
   "req": [
    "Petición I-⁠129 de tu empleador aprobada por USCIS",
    "Empleo temporal, agrícola (H-⁠2A) o no agrícola (H-⁠2B)",
    "Ningún cobro por darte el empleo",
    "Entrevista consular"
   ],
   "docs": [
    "Pasaporte",
    "Aviso de aprobación I-⁠797",
    "Confirmación del formulario DS-⁠160",
    "Oferta o contrato de trabajo",
    "Fotografía reciente",
    "Pruebas de vínculos con tu país"
   ],
   "fuente": [
    "uscis.gov",
    "https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-2b-temporary-non-agricultural-workers"
   ]
  }
 },
 "canada": {
  "nombre": "Canadá",
  "turismo": {
   "visa": "Visa de visitante (TRV)",
   "como": "Solicitud en línea ante IRCC y datos biométricos",
   "pesa": "Motivo claro del viaje y fondos suficientes",
   "cita": 0,
   "req": [
    "Vínculos con tu país: empleo, hogar o familia",
    "Dinero suficiente para tu estancia",
    "Buena salud y sin antecedentes",
    "Datos biométricos"
   ],
   "docs": [
    "Pasaporte",
    "Formulario IMM 5257",
    "Estados de cuenta de seis meses",
    "Carta de tu empleador",
    "Plan de viaje",
    "Carta de invitación, si visitas a alguien"
   ],
   "fuente": [
    "canada.ca",
    "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html"
   ]
  },
  "estudio": {
   "visa": "Permiso de estudios",
   "como": "Solicitud en línea ante IRCC y datos biométricos",
   "pesa": "Carta de aceptación de una institución designada (DLI)",
   "cita": 0,
   "req": [
    "Admisión en una institución designada (DLI)",
    "Carta de atestación provincial, en la mayoría de los casos",
    "Fondos para matrícula y manutención",
    "Datos biométricos"
   ],
   "docs": [
    "Pasaporte",
    "Carta de aceptación",
    "Carta de atestación provincial (PAL o TAL)",
    "Prueba de fondos",
    "Comprobante de pago de matrícula",
    "Traducciones al inglés o francés"
   ],
   "fuente": [
    "canada.ca",
    "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html"
   ]
  },
  "trabajo": {
   "visa": "Permiso de trabajo",
   "como": "Solicitud ante IRCC con la oferta de tu empleador",
   "pesa": "Oferta de empleo y, en muchos casos, un LMIA",
   "cita": 0,
   "req": [
    "Oferta de un empleador en Canadá",
    "LMIA positivo o número de oferta de empleo",
    "Experiencia para el puesto",
    "Datos biométricos"
   ],
   "docs": [
    "Pasaporte",
    "Carta de oferta",
    "Contrato de trabajo",
    "Copia del LMIA o número de oferta",
    "Constancias de experiencia y estudios",
    "Certificado CAQ, si trabajas en Quebec"
   ],
   "fuente": [
    "canada.ca",
    "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/employer-specific.html"
   ]
  }
 },
 "espana": {
  "nombre": "España",
  "turismo": {
   "visa": "Schengen tipo C, hasta 90 días en 180",
   "como": "Formulario Schengen y cita en el consulado o centro de visados",
   "pesa": "Seguro médico de viaje con cobertura mínima de 30,000 €",
   "cita": 1,
   "req": [
    "Pasaporte vigente tres meses después de tu salida",
    "Seguro médico con 30,000 € de cobertura mínima",
    "Medios económicos para toda la estancia",
    "Intención de salir antes de que venza"
   ],
   "docs": [
    "Pasaporte con dos páginas en blanco",
    "Formulario Schengen firmado",
    "Seguro médico de viaje",
    "Reserva de alojamiento o carta de invitación",
    "Reserva de ida y vuelta",
    "Estados de cuenta y constancia laboral"
   ],
   "fuente": [
    "exteriores.gob.es",
    "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx"
   ]
  },
  "estudio": {
   "visa": "Visado nacional de estudios (tipo D)",
   "como": "Formulario de visado nacional y cita consular",
   "pesa": "Carta de admisión y medios económicos",
   "cita": 1,
   "req": [
    "Admisión a tiempo completo en un centro reconocido",
    "Medios de al menos el 100 % del IPREM al mes",
    "Seguro de salud autorizado en España",
    "Si pasas de 180 días, antecedentes y certificado médico"
   ],
   "docs": [
    "Pasaporte",
    "Formulario de visado nacional",
    "Carta de admisión",
    "Póliza del seguro de salud",
    "Estados de cuenta o carta de beca",
    "Antecedentes penales apostillados"
   ],
   "fuente": [
    "exteriores.gob.es",
    "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx"
   ]
  },
  "trabajo": {
   "visa": "Visado de residencia y trabajo",
   "como": "Tu empleador pide la autorización en España y luego solicitas el visado",
   "pesa": "Autorización de trabajo concedida",
   "cita": 1,
   "req": [
    "Autorización de residencia y trabajo, que pide tu empleador",
    "Solicitud del visado en el mes siguiente a la concesión",
    "Sin antecedentes penales en los últimos cinco años",
    "Buena salud acreditada"
   ],
   "docs": [
    "Pasaporte",
    "Formulario de visado nacional",
    "Autorización concedida",
    "Contrato de trabajo",
    "Antecedentes penales apostillados",
    "Certificado médico"
   ],
   "fuente": [
    "exteriores.gob.es",
    "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx"
   ]
  }
 },
 "mexico": {
  "nombre": "México",
  "turismo": {
   "visa": "Visitante sin permiso para trabajar",
   "como": "Cita y entrevista en el consulado de México",
   "pesa": "Solvencia económica o arraigo comprobable",
   "cita": 1,
   "req": [
    "Estancia de hasta 180 días, sin empleo pagado",
    "Solvencia, arraigo o carta de invitación",
    "Estancia legal en el país donde la pides",
    "Entrevista en el consulado"
   ],
   "docs": [
    "Pasaporte y copia",
    "Formulario de solicitud",
    "Fotografía a color con fondo blanco",
    "Constancia de empleo",
    "Estados de cuenta de tres meses",
    "Escrituras o carta de invitación, si aplican"
   ],
   "fuente": [
    "gob.mx",
    "https://www.gob.mx/sre/acciones-y-programas/visas-para-extranjeros"
   ]
  },
  "estudio": {
   "visa": "Residente temporal estudiante",
   "como": "Cita consular y canje de la visa al llegar",
   "pesa": "Carta de aceptación de una institución reconocida",
   "cita": 1,
   "req": [
    "Estudios de más de 180 días",
    "Aceptación de una institución del Sistema Educativo Nacional",
    "Solvencia para matrícula, alojamiento y manutención",
    "Canje de la visa por la tarjeta al llegar"
   ],
   "docs": [
    "Pasaporte y copia",
    "Formulario de solicitud",
    "Carta de aceptación original",
    "Comprobantes de ingresos o beca",
    "Estados de cuenta de tres meses",
    "Fotografía a color con fondo blanco"
   ],
   "fuente": [
    "gob.mx",
    "https://www.gob.mx/sre/acciones-y-programas/visa-de-residente-temporal-estudiante"
   ]
  },
  "trabajo": {
   "visa": "Visa con oferta de empleo",
   "como": "Tu empleador inicia el trámite ante el INM",
   "pesa": "Autorización del INM antes de tu cita",
   "cita": 1,
   "req": [
    "Empleador inscrito ante el INM",
    "Autorización del INM con número NUT",
    "Entrevista en el consulado",
    "Canje por la tarjeta, si pasas de 180 días"
   ],
   "docs": [
    "Pasaporte y copia",
    "Oferta de empleo en papel membretado",
    "Oficio de autorización con el NUT",
    "Constancia de inscripción del empleador",
    "Formulario de solicitud",
    "Fotografía a color con fondo blanco"
   ],
   "fuente": [
    "gob.mx",
    "https://www.gob.mx/inm/documentos/preguntas-frecuentes-para-solicitar-visa-por-oferta-de-empleo"
   ]
  }
 },
 "reinounido": {
  "nombre": "Reino Unido",
  "turismo": {
   "visa": "Standard Visitor, hasta 6 meses",
   "como": "Solicitud en línea en GOV.UK y datos biométricos",
   "pesa": "Plan de viaje, fondos y razones para volver",
   "cita": 0,
   "req": [
    "Visita de hasta seis meses, con actividades permitidas",
    "Solicitud no antes de tres meses del viaje",
    "Fondos para el viaje y razones para volver",
    "Cita en un centro de solicitudes"
   ],
   "docs": [
    "Pasaporte",
    "Solicitud en línea",
    "Estados de cuenta",
    "Plan de viaje y alojamiento",
    "Constancia de empleo o estudios",
    "Traducciones certificadas al inglés"
   ],
   "fuente": [
    "gov.uk",
    "https://www.gov.uk/standard-visitor"
   ]
  },
  "estudio": {
   "visa": "Student visa",
   "como": "Solicitud en línea en GOV.UK y datos biométricos",
   "pesa": "Número CAS emitido por tu universidad",
   "cita": 0,
   "req": [
    "Plaza confirmada con número CAS",
    "Fondos en tu cuenta durante 28 días seguidos",
    "Inglés B2 para grado, B1 para niveles previos",
    "Prueba de tuberculosis, según tu país"
   ],
   "docs": [
    "Pasaporte",
    "Número CAS",
    "Estados de cuenta",
    "Certificado de inglés",
    "Resultado de tuberculosis, si aplica",
    "Permiso de tus padres, si eres menor"
   ],
   "fuente": [
    "gov.uk",
    "https://www.gov.uk/student-visa"
   ]
  },
  "trabajo": {
   "visa": "Skilled Worker",
   "como": "Solicitud en línea con el patrocinio de tu empleador",
   "pesa": "Certificate of Sponsorship de un empleador autorizado",
   "cita": 0,
   "req": [
    "Empleador autorizado por el Home Office",
    "Puesto dentro de la lista de ocupaciones elegibles",
    "Salario igual o mayor al mínimo de tu ocupación",
    "Inglés B2"
   ],
   "docs": [
    "Pasaporte",
    "Número del Certificate of Sponsorship",
    "Certificado de inglés",
    "Código, puesto y salario",
    "Estados de cuenta, si aplican",
    "Antecedentes penales, en ciertos empleos"
   ],
   "fuente": [
    "gov.uk",
    "https://www.gov.uk/skilled-worker-visa"
   ]
  }
 },
 "australia": {
  "nombre": "Australia",
  "turismo": {
   "visa": "Visitor, subclase 600",
   "como": "Solicitud en línea en ImmiAccount",
   "pesa": "Fondos y prueba de que tu visita es temporal",
   "cita": 0,
   "req": [
    "Visita temporal y genuina",
    "Dinero para tu estancia",
    "Requisitos de salud y buena conducta",
    "Estar fuera de Australia hasta la decisión"
   ],
   "docs": [
    "Páginas de datos del pasaporte",
    "Estados de cuenta",
    "Plan de viaje",
    "Carta de tu empleo o escuela",
    "Carta de invitación, si visitas a alguien",
    "Traducciones al inglés"
   ],
   "fuente": [
    "immi.homeaffairs.gov.au",
    "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas"
   ]
  },
  "estudio": {
   "visa": "Student, subclase 500",
   "como": "Solicitud en línea en ImmiAccount",
   "pesa": "Confirmation of Enrolment (CoE) de tu escuela",
   "cita": 0,
   "req": [
    "Curso de tiempo completo registrado en CRICOS",
    "Seguro médico de estudiante (OSHC)",
    "Fondos para estudios y manutención",
    "Nivel de inglés, según tu pasaporte"
   ],
   "docs": [
    "Pasaporte",
    "Confirmación de inscripción (CoE)",
    "Póliza OSHC",
    "Prueba de fondos",
    "Certificado de inglés, si te lo piden",
    "Respuestas de estudiante genuino"
   ],
   "fuente": [
    "immi.homeaffairs.gov.au",
    "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500"
   ]
  },
  "trabajo": {
   "visa": "Skills in Demand, subclase 482",
   "como": "Solicitud en línea tras la nominación del empleador",
   "pesa": "Nominación de un empleador patrocinador",
   "cita": 0,
   "req": [
    "Nominación de un empleador patrocinador",
    "Un año de experiencia en la ocupación",
    "Nivel de inglés de la tabla vigente",
    "Evaluación de competencias, en ciertos oficios"
   ],
   "docs": [
    "Pasaporte",
    "Currículum de los últimos cinco años",
    "Títulos y certificados",
    "Cartas de tus empleadores",
    "Resultado del examen de inglés",
    "Antecedentes policiales"
   ],
   "fuente": [
    "immi.homeaffairs.gov.au",
    "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482"
   ]
  }
 }
};
