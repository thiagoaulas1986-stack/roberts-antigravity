# 🚀 Guia Completo de Deploy via FTP - Roberts LDC Website

## 📋 PRÉ-REQUISITOS

### Informações Necessárias do Hosting
Você precisará dessas informações (fornecidas pela empresa de hospedagem):

```
✓ FTP Host: ftp.seudominio.com (ou IP: 192.168.1.1)
✓ FTP Username: seu_usuario
✓ FTP Password: sua_senha
✓ FTP Port: 21 (padrão) ou 22 (SFTP)
✓ Diretório raiz: /public_html/ ou /www/ ou /httpdocs/
```

**Onde encontrar**: Email de boas-vindas da hospedagem ou painel de controle (cPanel, Plesk, etc.)

---

## 🛠️ OPÇÃO 1 - FileZilla (RECOMENDADO)

### 1. Download e Instalação

**Windows/Mac/Linux:**
- Download: https://filezilla-project.org/download.php?type=client
- Instale a versão "FileZilla Client" (NÃO Server)

### 2. Configurar Conexão

1. **Abra FileZilla**
2. **Arquivo** → **Site Manager** (ou Ctrl+S)
3. Clique em **"New Site"**
4. Configure:

```
Nome do Site: Roberts LDC Website
Host: ftp.seudominio.com
Port: 21
Protocol: FTP - File Transfer Protocol
Encryption: Use explicit FTP over TLS if available
Logon Type: Normal
User: seu_usuario
Password: sua_senha
```

5. Clique **"Connect"**

### 3. Upload dos Arquivos

**Estrutura esperada no servidor:**
```
/public_html/              (← Seu diretório raiz)
├── index.html             (← Upload aqui)
├── carpentry.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .htaccess
├── css/
│   ├── styles.css
│   └── carpentry.css
├── js/
│   └── main.js
└── images/
    └── (todas as imagens OTIMIZADAS)
```

**Passo a passo:**

1. **Painel esquerdo** = Seu computador
   - Navegue até: `/Users/dockpluspro/roberts-comet-gemini/roberts-website/`

2. **Painel direito** = Servidor
   - Navegue até: `/public_html/` (ou `/www/` ou `/httpdocs/`)

3. **Selecione e arraste:**
   - ✓ index.html
   - ✓ carpentry.html
   - ✓ favicon.svg
   - ✓ robots.txt
   - ✓ sitemap.xml
   - ✓ .htaccess
   - ✓ Pasta `css/` (inteira)
   - ✓ Pasta `js/` (inteira)
   - ✓ Pasta `images/` (inteira - **APÓS OTIMIZAR!**)

4. **Aguarde** o upload completar (barra verde na parte inferior)

### 4. Verificar Permissões

No FileZilla, clique direito em cada arquivo/pasta → **File Permissions**:

```
✓ Arquivos (.html, .css, .js, .txt, .xml):  644 (rw-r--r--)
✓ Pastas (css/, js/, images/):               755 (rwxr-xr-x)
✓ .htaccess:                                  644 (rw-r--r--)
```

**Ou via comando (se tiver SSH):**
```bash
chmod 644 *.html *.txt *.xml .htaccess
chmod 755 css/ js/ images/
chmod 644 css/* js/* images/*
```

---

## 🛠️ OPÇÃO 2 - Cyberduck (macOS/Windows)

### 1. Download
- Download: https://cyberduck.io/download/

### 2. Nova Conexão
1. Clique em **"Open Connection"**
2. Selecione protocolo: **FTP (File Transfer Protocol)**
3. Preencha:
   - Server: `ftp.seudominio.com`
   - Port: `21`
   - Username: `seu_usuario`
   - Password: `sua_senha`
4. Clique **"Connect"**

### 3. Upload
- Arraste e solte arquivos da pasta do projeto para o servidor
- Mesmo procedimento do FileZilla

---

## 🛠️ OPÇÃO 3 - cPanel File Manager (Navegador)

### 1. Acessar cPanel
- URL: `https://seudominio.com/cpanel` ou `https://seudominio.com:2083`
- Login com credenciais da hospedagem

### 2. File Manager
1. Clique em **"File Manager"** (ícone de pasta)
2. Navegue até `/public_html/`

### 3. Upload
1. Clique em **"Upload"** no topo
2. Selecione todos os arquivos:
   - Arraste ou clique "Select File"
   - Upload `index.html`, `carpentry.html`, `favicon.svg`, etc.
3. Aguarde 100% de upload
4. Volte para File Manager

### 4. Upload de Pastas (ZIP)
**Mais rápido para CSS, JS, Images:**

1. **No seu computador:**
   ```bash
   cd /Users/dockpluspro/roberts-comet-gemini/roberts-website/
   zip -r css.zip css/
   zip -r js.zip js/
   zip -r images.zip images/
   ```

2. **No cPanel File Manager:**
   - Upload `css.zip`, `js.zip`, `images.zip`
   - Clique direito em cada `.zip` → **"Extract"**
   - Delete os arquivos `.zip` após extrair

---

## 🛠️ OPÇÃO 4 - Linha de Comando (FTP)

### macOS/Linux

```bash
# 1. Conectar ao FTP
ftp ftp.seudominio.com

# Digite username e password quando solicitado

# 2. Navegar para diretório correto
cd public_html

# 3. Upload arquivo individual
put index.html

# 4. Upload múltiplos arquivos
mput *.html *.txt *.xml

# 5. Upload pasta completa (usar mput recursivo)
# Nota: Comando FTP básico não suporta upload de pastas
# Use LFTP para isso:
```

### Usando LFTP (Melhor para pastas)

```bash
# Instalar LFTP
brew install lftp  # macOS
# sudo apt-get install lftp  # Ubuntu

# Conectar e fazer mirror
lftp -u seu_usuario,sua_senha ftp.seudominio.com

# No prompt do LFTP:
cd public_html
mirror -R /Users/dockpluspro/roberts-comet-gemini/roberts-website/ .

# -R = Reverse (upload), . = diretório atual
```

---

## ✅ CHECKLIST PÓS-UPLOAD

### 1. Verificar Arquivos no Servidor

Certifique-se que todos os arquivos foram enviados:

```
□ index.html
□ carpentry.html
□ favicon.svg
□ robots.txt
□ sitemap.xml
□ .htaccess
□ css/styles.css
□ css/carpentry.css
□ js/main.js
□ images/ (47 arquivos .jpg + logos)
```

### 2. Testar o Site

**Abra no navegador:**
```
https://seudominio.com
```

**Testes básicos:**
- [ ] Página inicial carrega
- [ ] Imagens aparecem
- [ ] Carousel do hero funciona
- [ ] Menu mobile funciona (teste em mobile)
- [ ] Links de navegação funcionam
- [ ] Página carpentry.html carrega
- [ ] Filtros do portfolio funcionam
- [ ] Formulário aparece (backend precisa ser configurado)

### 3. Testar em Múltiplos Dispositivos

**Desktop:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

**Mobile:**
- [ ] Safari (iPhone)
- [ ] Chrome (Android)

**Tablet:**
- [ ] Safari (iPad)

### 4. Verificar Performance

**PageSpeed Insights:**
```
https://pagespeed.web.dev/
Digite: seudominio.com
```

**Meta:** Score > 90 (mobile e desktop)

---

## 🔧 CONFIGURAÇÕES PÓS-DEPLOY

### 1. Atualizar URLs nas Meta Tags

**Edite `index.html` no servidor:**

Substitua todas as ocorrências de `https://robertsldc.com/` pelo seu domínio real.

**Via FileZilla:**
1. Clique direito em `index.html` → **View/Edit**
2. Encontre linhas 20-32 (meta tags Open Graph)
3. Substitua URLs
4. Salve (FileZilla fará upload automático)

**Via cPanel File Manager:**
1. Clique direito em `index.html` → **Edit**
2. Faça as alterações
3. **Save Changes**

### 2. Ativar HTTPS Redirect

**Edite `.htaccess` no servidor:**

Descomente (remova `#`) das linhas:

```apache
# Encontre esta seção:
# <IfModule mod_rewrite.c>
#   RewriteEngine On
#   RewriteCond %{HTTPS} off
#   RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
# </IfModule>

# Remova os # para ficar assim:
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

**⚠️ IMPORTANTE:** Só faça isso DEPOIS de configurar SSL/HTTPS no seu hosting!

### 3. Configurar SSL/HTTPS

**Via cPanel:**
1. Procure **"SSL/TLS"** ou **"Let's Encrypt"**
2. Selecione seu domínio
3. Clique **"Issue"** ou **"Install Certificate"**
4. Aguarde 5-10 minutos

**Ou peça suporte da hospedagem para ativar SSL gratuito (Let's Encrypt)**

---

## 🐛 TROUBLESHOOTING

### Problema: "500 Internal Server Error"

**Causa:** Erro no `.htaccess`

**Solução:**
1. Renomeie `.htaccess` para `.htaccess.bak`
2. Teste o site
3. Se funcionar, o problema está no `.htaccess`
4. Revise o arquivo linha por linha

### Problema: Imagens não aparecem

**Causa:** Permissões incorretas ou caminho errado

**Solução:**
```bash
# Verificar permissões
chmod 755 images/
chmod 644 images/*

# Verificar se pasta existe
ls -la images/

# Verificar se imagens estão lá
ls images/ | head -10
```

### Problema: CSS não carrega

**Causa:** Caminho incorreto ou permissões

**Solução:**
1. Verifique se `css/styles.css` existe no servidor
2. Verifique permissões: `chmod 644 css/styles.css`
3. Limpe cache do navegador (Ctrl+Shift+R)

### Problema: Site não redireciona para HTTPS

**Causa:** SSL não configurado ou redirect não ativado

**Solução:**
1. Primeiro, configure SSL no hosting
2. Teste: `https://seudominio.com`
3. Se funciona, ative redirect no `.htaccess`

---

## 📊 VERIFICAÇÃO FINAL

Após deploy, verifique:

### Performance
- [ ] PageSpeed Score > 90
- [ ] Tempo de carregamento < 3s
- [ ] Todas as imagens carregam

### SEO
- [ ] robots.txt acessível: `seudominio.com/robots.txt`
- [ ] sitemap.xml acessível: `seudominio.com/sitemap.xml`
- [ ] Meta tags corretas (view source)
- [ ] Favicon aparece

### Funcionalidade
- [ ] Menu mobile funciona
- [ ] Carousel hero funciona
- [ ] Filtros portfolio funcionam
- [ ] Links telefone funcionam
- [ ] Scroll suave funciona

### Segurança
- [ ] HTTPS ativo (cadeado verde)
- [ ] Headers de segurança ativos
- [ ] .htaccess protegendo arquivos sensíveis

---

## 📞 SUPORTE

**Problemas com FTP?**
- Contate suporte da hospedagem
- Forneça: mensagem de erro exata + screenshots

**Problemas com o site?**
- Verifique console do navegador (F12)
- Teste em modo anônimo
- Limpe cache

---

## 🎯 PRÓXIMOS PASSOS

Após deploy bem-sucedido:

1. **Google Search Console**
   - Adicione propriedade
   - Submeta sitemap.xml

2. **Google Analytics**
   - Configure conta
   - Adicione código de tracking

3. **Google My Business**
   - Crie/reivindique listagem
   - Adicione fotos e informações

4. **Monitoramento**
   - Configure uptime monitoring
   - Configure backups automáticos

---

**Data:** 19 de Novembro de 2024
**Versão:** 1.0
**Site:** Roberts LDC Design and Construction

🌿 *Built with care and attention to detail*
