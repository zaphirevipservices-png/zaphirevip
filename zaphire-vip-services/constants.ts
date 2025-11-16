import { Language, TranslationData } from './types';

export const WHATSAPP_NUMBER = '17864617864';

export const logoUrl = '/icons/icon-192.png';

export const serviceImageUrls = [
  '/images/eventos-privados.jpg',
  '/images/organizacion-viajes.jpg',
  '/images/empaquetado-mudanzas.jpg',
  '/images/organizacion-closets.jpg',
  '/images/servicios-ninera.jpg',
  '/images/cuidado-mascotas.jpg',
  '/images/servicios-especiales-para-tu-hogar.jpg',
];

const enServices = [
  { name: "Private Events", desc: "Waiters and Bartender\nCheese/Charcuterie Board\nTable Decoration", image: serviceImageUrls[0] },
  { name: "Travel Organization", desc: "Pack and organize your suitcases\nPerfect Outfits with your travel itinerary", image: serviceImageUrls[1] },
  { name: "Packing for Moves", desc: "Packing Service\nUnpacking/Organization Service\nWith great care and extreme detail", image: serviceImageUrls[2] },
  { name: "Closet Organization", desc: "Closet Organization\nKitchen Organization\nRoom Organization", image: serviceImageUrls[3] },
  { name: "Nanny Services", desc: "Baby Sitting\nChild Sitting (Travel Available / Short Term)\nResponsibility, Experience, Loving Care", image: serviceImageUrls[4] },
  { name: "Pet Care", desc: "Dog Sitting\nCat Sitting\nWe love these members of our family", image: serviceImageUrls[5] },
  { name: "Special Services For Your Home", desc: "Christmas Decoration\nWindow Cleaning\nWorker Supervision\nLet Us Know What Else We Can Do For You", image: serviceImageUrls[6] }
];

const esServices = [
  { name: "Eventos Privados", desc: "Meseros y Bartender\nTabla de Quesos/Charcutería\nDecoración de Mesas", image: serviceImageUrls[0] },
  { name: "Organización de Viajes", desc: "Empacar y organizar tus maletas\nOutfits Perfectos con tu itinerario de viaje", image: serviceImageUrls[1] },
  { name: "Empaquetado Para Mudanzas", desc: "Servicio de Empaquetado\nServicio de Desempaquetado/organización\nCon mucha atención y detalle extremo", image: serviceImageUrls[2] },
  { name: "Organización de Closets", desc: "Organización de Closets\nOrganización de Cocinas\nOrganización de Habitación", image: serviceImageUrls[3] },
  { name: "Servicio de Niñera", desc: "Cuidado de Bebés\nCuidado de Niños (Disponibilidad de Viajar / Corto Plazo)\nResponsabilidad, Experiencia, Atención con Amor", image: serviceImageUrls[4] },
  { name: "Cuidado de Mascotas", desc: "Cuidado de Perros\nCuidado de Gatos\nAmamos a estos integrantes de nuestra familia", image: serviceImageUrls[5] },
  { name: "Servicios Especiales Para Tu Hogar", desc: "Decoración Navideña\nLimpieza de Ventanas\nSupervisión de Trabajadores\nDéjanos Saber Qué Más Podemos Hacer Por Ti", image: serviceImageUrls[6] }
];


export const translations: Record<Language, TranslationData> = {
  en: {
    subtitle: "Personalized Experience",
    welcomeKicker: "ZAPHIRE VIP SERVICES",
    heroTitle: "Personalized Experiences and Solutions",
    heroDescription: "At Zaphire, our clients are unique and very special.<br />It is our priority to take care of every detail. Let me know how we can help you, it will be a pleasure.<br /><br />AT ZAPHIRE VIP SERVICES<br />Everything is Possible.",
    privacyNotice: "Your personal information is handled with the utmost confidentiality and security. We only use your data to process your request and never share it with third parties.",
    formKicker: "GET IN TOUCH",
    formTitle: "Request Your Service",
    labelName: "Full Name *",
    labelEmail: "Email *",
    labelPhone: "Phone",
    labelAddress: "Address *",
    labelCity: "City *",
    labelService: "Service *",
    labelDate: "Preferred Date *",
    labelTime: "Preferred Time *",
    labelMessage: "Message",
    labelPrivacy: "I accept the privacy policy and consent to the processing of my data *",
    formFooterNote: "Each service is personalized. We give you the estimate according to your requirements.",
    submitBtn: "Submit Form",
    btnSelectService: "Service Selection",
    modalTitle: "Choose your service",
    cancelModal: "Cancel",
    confirmService: "Confirm",
    modalFooterText: "Each service is personalized. We give you the estimate according to your requirement.",
    footerText: "© 2024 Zaphire VIP Services. All rights reserved. | Luxury personalized services.",
    languageSelector: "Language",
    services: enServices,
  },
  es: {
    subtitle: "Experiencia Personalizada",
    welcomeKicker: "ZAPHIRE VIP SERVICES",
    heroTitle: "Experiencias y Soluciones Personalizadas",
    heroDescription: "En Zaphire, nuestros clientes son únicos y muy especiales.<br />Es nuestra prioridad cuidar cada detalle. Déjame saber cómo podemos ayudarte, será un placer.<br /><br />EN ZAPHIRE VIP SERVICES<br />Todo es Posible.",
    privacyNotice: "Tu información personal se maneja con la máxima confidencialidad y seguridad. Solo usamos tus datos para procesar tu solicitud y nunca los compartimos con terceros.",
    formKicker: "CONTÁCTANOS",
    formTitle: "Solicita tu Servicio",
    labelName: "Nombre Completo *",
    labelEmail: "Correo Electrónico *",
    labelPhone: "Teléfono",
    labelAddress: "Dirección *",
    labelCity: "Ciudad *",
    labelService: "Servicio *",
    labelDate: "Fecha Preferida *",
    labelTime: "Hora Preferida *",
    labelMessage: "Mensaje",
    labelPrivacy: "Acepto la política de privacidad y consiento el procesamiento de mis datos *",
    formFooterNote: "Cada servicio es personalizado. Te damos el estimado de acuerdo a tus requerimientos.",
    submitBtn: "Enviar Formulario",
    btnSelectService: "Selección de Servicios",
    modalTitle: "Elige tu servicio",
    cancelModal: "Cancelar",
    confirmService: "Confirmar",
    modalFooterText: "Cada servicio es personalizado. Te damos el estimado, de acuerdo a tu requerimiento.",
    footerText: "© 2024 Zaphire VIP Services. Todos los derechos reservados. | Servicios de lujo personalizados.",
    languageSelector: "Idioma",
    services: esServices,
  }
};