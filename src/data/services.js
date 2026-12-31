import webImage from '../assets/images/service-web.png';
import appsImage from '../assets/images/service-apps.png';
import desktopImage from '../assets/images/service-escritorio.png';
import automationImage from '../assets/images/service-automatizaciones.png';
import aiImage from '../assets/images/service-ia.png';
import consultingImage from '../assets/images/service-consultoria.png';
import maintenanceImage from '../assets/images/service-mantenimiento.png';
import webIcon from '../assets/icons/service-web.svg';
import appsIcon from '../assets/icons/service-apps.svg';
import automationIcon from '../assets/icons/service-automatizaciones.svg';
import aiIcon from '../assets/icons/service-ia.svg';
import consultingIcon from '../assets/icons/service-consultoria.svg';
import maintenanceIcon from '../assets/icons/service-mantenimiento.svg';

export const services = [
  {
    id: 'web',
    title: 'Desarrollo Web',
    description: 'Plataformas web rápidas, accesibles y fáciles de mantener.',
    image: webImage,
    icon: webIcon,
  },
  {
    id: 'apps',
    title: 'Apps Móviles',
    description: 'Desarrollamos apps móviles a medida para iOS y Android.',
    image: appsImage,
    icon: appsIcon,
  },
  {
    id: 'escritorio',
    title: 'Aplicaciones de escritorio',
    description: 'Plataformas web rápidas, accesibles y fáciles de mantener.',
    image: desktopImage,
    icon: webIcon,
  },
  {
    id: 'automatizaciones',
    title: 'Automatizaciones',
    description: 'Automatizamos procesos para que tu operación escale.',
    image: automationImage,
    icon: automationIcon,
  },
  {
    id: 'ia',
    title: 'Inteligencia Artificial',
    description: 'Aplicamos IA a problemas concretos de tu negocio.',
    image: aiImage,
    icon: aiIcon,
  },
  {
    id: 'consultoria',
    title: 'Consultoría',
    description: 'Acompañamos decisiones técnicas con criterio de ingeniería.',
    image: consultingImage,
    icon: consultingIcon,
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento',
    description: 'Mantenemos tus sistemas estables, seguros y al día.',
    image: maintenanceImage,
    icon: maintenanceIcon,
  },
];
