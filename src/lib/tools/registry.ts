import { ToolDefinition } from "@/types/studio";

export const TOOLS_REGISTRY: ToolDefinition[] = [
  { id: "qrcode", name: "Placa de QR Code", description: "Google, Instagram, WhatsApp, Wi-Fi, Pix e cardápio.", category: "negocios", ready3D: true },
  { id: "chaveiros", name: "Chaveiros em Lote", description: "1 nome ou lista com até 40 nomes no mesmo arquivo.", category: "negocios", ready3D: true },
  { id: "nomes", name: "Nome 3D em Pé", description: "Com ou sem base unificada, letras separadas por cor.", category: "presentes", ready3D: true },
  { id: "medalhas", name: "Medalhas e Troféus", description: "Contorno automático, formatos e plaquinha de pódio.", category: "negocios", ready3D: true },
  { id: "tubos", name: "Conexões para Tubos", description: "Luva, cotovelo, T, Y, redutor e braçadeira paramétrica.", category: "oficina", ready3D: true },
  { id: "pintor", name: "Pintar por Clique", description: "Pinte partes do modelo para AMS ou separe por cor.", category: "oficina", ready3D: false },
  { id: "partes", name: "Cortar em Partes", description: "Separe com pinos e furos de alinhamento configuráveis.", category: "oficina", ready3D: false },
  { id: "cortador", name: "Cortar por Cor", description: "Separe peças grandes ou por cor para encaixe.", category: "oficina", ready3D: false },
  { id: "logo", name: "Logo em 3D", description: "Transforme logo 2D em placa, chaveiro ou ímã.", category: "negocios", ready3D: false },
  { id: "caixas", name: "Caixa com Esteira", description: "Tampa deslizante de ripas com temas ou logo.", category: "presentes", ready3D: false },
  { id: "preparar", name: "Preparar Modelo 3D", description: "Fecha malha, escala, base e separa cores (Meshy/Tripo).", category: "oficina", ready3D: false },
  { id: "duplo", name: "Nome Duplo (Ambigrama)", description: "Dois nomes que alternam ao girar a peça.", category: "presentes", ready3D: false },
  { id: "topos", name: "Topo de Bolo", description: "Modelos com nome, idade e hastes para espetar.", category: "presentes", ready3D: false },
  { id: "placas", name: "Placas Personalizadas", description: "Mesa, porta, homenagem e identificação com suporte.", category: "negocios", ready3D: false },
  { id: "luminarias", name: "Luminária Lithophane", description: "Sua foto aparece na cúpula quando a luz acende.", category: "presentes", ready3D: false },
  { id: "vetor", name: "Imagem para SVG", description: "Converta PNG/JPG em curvas limpas para extrusão 3D.", category: "oficina", ready3D: false },
  { id: "fidgets", name: "Fidget de Espiral", description: "Modelos paramétricos com nome ou ícone no topo.", category: "presentes", ready3D: false },
  { id: "estencil", name: "Estêncil / Máscara", description: "Molde vazado para pintura em até 4 cores.", category: "oficina", ready3D: false },
  { id: "carro", name: "Placa de Carro", description: "Nome, cores e faixa para chaveiro ou ímã.", category: "presentes", ready3D: false },
  { id: "pet", name: "Retrato do Pet", description: "Relevo multicamadas para chaveiro ou plaquinha.", category: "presentes", ready3D: false },
];
