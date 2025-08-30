#!/usr/bin/env node

const colors = {
  blue: '\x1b[34m',
  yellow: '\x1b[33m', 
  green: '\x1b[32m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bold: '\x1b[1m',
  reset: '\x1b[0m'
};

const banner = `
${colors.yellow}${colors.bold}
  ██████╗      ██╗ ██████╗      ███╗   ███╗████████╗
  ██╔══██╗     ██║██╔════╝      ████╗ ████║╚══██╔══╝
  ██████╔╝     ██║██║     █████╗██╔████╔██║   ██║   
  ██╔═══╝ ██   ██║██║     ╚════╝██║╚██╔╝██║   ██║   
  ██║     ╚█████╔╝╚██████╗      ██║ ╚═╝ ██║   ██║   
  ╚═╝      ╚════╝  ╚═════╝      ╚═╝     ╚═╝   ╚═╝   
${colors.reset}
${colors.yellow}${colors.bold}              OMNIS POTESTAS A LEGE${colors.reset}
${colors.cyan}        Polícia Judiciária Civil de Mato Grosso${colors.reset}

${colors.green}+-----------------------------------------------------+
|  🚨 Sistema de Pessoas Desaparecidas               |
|  ⚖️  Desenvolvido para impacto social               |  
|  🔍 Conectando tecnologia e segurança pública      |
|  👨‍💻 Developer: João Rondon                       |
+-----------------------------------------------------+${colors.reset}

${colors.white}Iniciando ambiente de desenvolvimento...${colors.reset}
`;

console.log(banner);

// Aguardar um pouco para o banner ser visível
setTimeout(() => {
  console.log(`${colors.cyan}🚀 Servidor será iniciado em breve...\n${colors.reset}`);
}, 1000);
