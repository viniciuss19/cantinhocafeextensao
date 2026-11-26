/* =========================================================
   Dados do negócio — ÚNICO lugar para trocar contato,
   endereço e horários. O resto da página lê daqui.
   (Instagram, e-mail e horários ainda são de exemplo.)
   ========================================================= */
window.CC = window.CC || {};

window.CC.config = {
  whatsapp: '554388704740',             // DDI + DDD + número, só dígitos
  telefoneExibicao: '(43) 8870-4740',
  instagram: 'cantinhodocafe',          // sem @
  email: 'contato@cantinhodocafe.com.br',
  endereco: 'Av. Higienópolis, 210 – Loja 18 (térreo)',
  // Endereço usado para buscar no mapa (com cidade, para o Google achar o lugar certo)
  enderecoMapa: 'Av. Higienópolis, 210, Londrina - PR',

  // Índice = dia da semana (0 = domingo … 6 = sábado). null = fechado.
  horarios: [
    { dia: 'Domingo', abre: '08:00', fecha: '13:00' },
    { dia: 'Segunda', abre: '07:00', fecha: '19:00' },
    { dia: 'Terça',   abre: '07:00', fecha: '19:00' },
    { dia: 'Quarta',  abre: '07:00', fecha: '19:00' },
    { dia: 'Quinta',  abre: '07:00', fecha: '19:00' },
    { dia: 'Sexta',   abre: '07:00', fecha: '20:00' },
    { dia: 'Sábado',  abre: '08:00', fecha: '18:00' }
  ]
};
