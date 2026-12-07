import dataSvg from "../assets/icons/servicesIcons/data.svg";
import networkSvg from "../assets/icons/servicesIcons/network.svg";
import performanceSvg from "../assets/icons/servicesIcons/performance.svg";
import peripheralsSupportSvg from "../assets/icons/servicesIcons/peripheralsSupport.svg";
import printerSvg from "../assets/icons/servicesIcons/printer.svg";
import updateHardwareSvg from "../assets/icons/servicesIcons/updateHardware.svg";
import updateSoftwareSvg from "../assets/icons/servicesIcons/updateSoftware.svg";
import virusSvg from "../assets/icons/servicesIcons/virus.svg";
import vpnSvg from "../assets/icons/servicesIcons/vpn.svg";

export const CATEGORIES = {
  data: {
    name: "Recuperação de Dados",
    icon: dataSvg,
  },
  network: {
    name: "Solução de problemas de conectividade de internet",
    icon: networkSvg,
  },
  performance: {
    name: "Otimização de desempenho do sistema operacional",
    icon: performanceSvg,
  },
  peripherals: {
    name: "Suporte a periféricos",
    icon: peripheralsSupportSvg,
  },
  printer: {
    name: "Suporte a impressoras",
    icon: printerSvg,
  },
  hardware: {
    name: "Instalação e atualização de hardwares",
    icon: updateHardwareSvg,
  },
  software: {
    name: "Instalação e atualização de softwares",
    icon: updateSoftwareSvg,
  },
  virus: {
    name: "Diagnóstico e remoção de vírus",
    icon: virusSvg,
  },
  vpn: {
    name: "Configuração de VPN e Acesso Remoto",
    icon: vpnSvg,
  },
};

export const CATEGORIES_KEYS = Object.keys(CATEGORIES) as Array<keyof typeof CATEGORIES>
