# Portfólio de Nério Manuel — executar no PC

1. Instala o Node.js 22.12 ou mais recente (https://nodejs.org/).
2. Extrai este ZIP para uma pasta.
3. Abre o terminal nessa pasta (onde está package.json).
4. Executa `npm install` (precisa de internet na primeira instalação).
5. Executa `npm run dev`.
6. Abre http://localhost:3000 no navegador.

Não abras os ficheiros directamente com duplo clique: o site precisa do comando acima. Mantém o terminal aberto. Para parar, usa Ctrl+C.

As imagens do retrato e dos projectos estão incluídas em public/images. As fontes e os logótipos das tecnologias são carregados pela internet. Equilibra não possui ligação pública; a sua capa é uma composição tipográfica, não uma captura da aplicação.

Para editar os textos e ligações: src/routes/index.tsx. Estilo: src/styles.css. Retrato: src/components/particle-portrait.tsx.

Comandos adicionais: npm test (testes) e npm run build (compilar).

## Formulário de contacto

Usa o Web3Forms. Em https://web3forms.com pede uma "Access Key" com o email neriomanuel03@outlook.com, copia a chave que receberes e cola-a em ACCESS_KEY, no ficheiro src/components/contact.tsx.
