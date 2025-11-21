# 📊 Guia de Configuração - Google Analytics 4

## 🎯 Objetivo

Instalar Google Analytics 4 (GA4) no site da Roberts LDC para rastrear:
- Visitantes e pageviews
- Origem do tráfego
- Comportamento dos usuários
- Conversões (cliques em telefone, formulários)
- Performance de páginas

---

## 📋 PASSO 1 - Criar Conta Google Analytics

### 1.1 Acessar Google Analytics

1. Vá para: https://analytics.google.com/
2. Faça login com conta Google (Gmail)
3. Clique em **"Start measuring"** ou **"Começar a medir"**

### 1.2 Criar Conta

**Account Setup:**
```
Account Name: Roberts LDC Design and Construction
☑ Share data with Google (recomendado)
☑ Share insights with Google (opcional)
```

Clique **"Next"**

### 1.3 Criar Propriedade

**Property Setup:**
```
Property Name: Roberts LDC Website
Reporting Time Zone: (GMT-05:00) Eastern Time
Currency: USD - US Dollar ($)
```

Clique **"Next"**

### 1.4 Detalhes do Negócio

**Business Details:**
```
Industry: Construction and Landscaping (ou Real Estate)
Business Size: Small (1-10 employees)

Business Objectives (selecione):
☑ Get baseline reports
☑ Measure customer engagement
☑ Examine user behavior
```

Clique **"Create"**

### 1.5 Aceitar Termos

- ☑ Aceito os Termos de Serviço
- ☑ Aceito o Processamento de Dados (GDPR)

Clique **"I Accept"**

---

## 📋 PASSO 2 - Configurar Data Stream (Web)

### 2.1 Adicionar Stream

1. Após criar conta, você verá **"Set up a data stream"**
2. Clique em **"Web"**

### 2.2 Configurar Stream

**Stream Setup:**
```
Website URL: https://robertsldc.com
             (ou seu domínio real)

Stream Name: Roberts LDC Main Website

☑ Enable enhanced measurement (RECOMENDADO)
  Isso rastreia automaticamente:
  - Page views
  - Scrolls
  - Outbound clicks
  - Site search
  - Video engagement
  - File downloads
```

Clique **"Create Stream"**

### 2.3 Copiar Measurement ID

Você verá uma tela com:
```
Measurement ID: G-XXXXXXXXXX
                 ^^^^^^^^^^^
         Copie este código!
```

**Guarde este ID!** Você vai usar no próximo passo.

---

## 📋 PASSO 3 - Instalar Código no Website

### Opção A - Instalação Manual (Recomendado)

#### 3.1 Copiar Código de Tracking

Na mesma tela, role para baixo e encontre:

**"Global site tag (gtag.js)"**

Clique em **"View tag instructions"** ou copie o código que aparece:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**IMPORTANTE:** Substitua `G-XXXXXXXXXX` pelo seu Measurement ID real!

#### 3.2 Adicionar ao index.html

**Arquivo:** `index.html`

Adicione o código **ANTES** do `</head>`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- ... outras meta tags ... -->

    <!-- Styles -->
    <link rel="stylesheet" href="css/styles.css">

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-XXXXXXXXXX');
    </script>

    <!-- Schema.org Markup -->
    <script type="application/ld+json">
    <!-- ... -->
</head>
```

#### 3.3 Adicionar ao carpentry.html

Repita o mesmo processo para `carpentry.html` - adicione o mesmo código antes do `</head>`.

---

## 📋 PASSO 4 - Configurar Event Tracking Customizado

### 4.1 Rastrear Cliques em Telefone

**Arquivo:** `js/main.js`

Encontre a seção de phone tracking (linha ~239) e atualize:

```javascript
// ========== PHONE CLICK TRACKING ==========
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        // Send to Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'phone_click', {
                'event_category': 'contact',
                'event_label': link.getAttribute('href'),
                'value': 1
            });
        }
    });
});
```

### 4.2 Rastrear Cliques em Botões CTA

Adicione após o código de phone tracking:

```javascript
// ========== CTA BUTTON TRACKING ==========
document.querySelectorAll('.btn-gold, .btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        if (typeof gtag !== 'undefined') {
            const buttonText = this.textContent.trim();
            gtag('event', 'cta_click', {
                'event_category': 'engagement',
                'event_label': buttonText,
                'value': 1
            });
        }
    });
});
```

### 4.3 Rastrear Submissão de Formulário

Encontre a seção de form submission (linha ~120) e atualize:

```javascript
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Track form submission
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                'event_category': 'contact',
                'event_label': 'contact_form',
                'value': 1
            });
        }

        // Show success message
        alert('Thank you for your message! We will contact you soon.');

        // Reset form
        contactForm.reset();
    });
}
```

---

## 📋 PASSO 5 - Testar Instalação

### 5.1 Teste em Tempo Real

1. Vá para Google Analytics
2. No menu esquerdo: **Reports** → **Realtime**
3. Abra seu site em outra aba: `https://seudominio.com`
4. Volte para Google Analytics

**Você deve ver:**
- ✓ 1 usuário ativo
- ✓ Localização geográfica
- ✓ Página visualizada

### 5.2 Teste de Eventos

**No seu site, teste:**

1. **Clique no telefone**
   - Em Analytics Realtime → Events
   - Deve aparecer: `phone_click`

2. **Clique em "Free Consultation"**
   - Deve aparecer: `cta_click`

3. **Submeta o formulário**
   - Deve aparecer: `form_submit`

### 5.3 Google Tag Assistant (Extensão Chrome)

1. Instale: https://chrome.google.com/webstore (busque "Tag Assistant")
2. Abra seu site
3. Clique no ícone da extensão
4. Deve mostrar: ✓ Google Analytics 4 detectado

---

## 📋 PASSO 6 - Configurações Recomendadas

### 6.1 Ativar Google Signals

**Permite rastreamento cross-device:**

1. Analytics → **Admin** (engrenagem)
2. Property Settings → **Data Settings** → **Data Collection**
3. Ative **"Google signals data collection"**
4. Salve

### 6.2 Configurar Conversões

**Marcar eventos importantes como conversões:**

1. Analytics → **Admin**
2. Property → **Events**
3. Encontre eventos: `phone_click`, `form_submit`
4. Clique no toggle **"Mark as conversion"**

### 6.3 Criar Audiences

**Para remarketing futuro:**

1. Analytics → **Admin**
2. Property → **Audiences**
3. **New Audience** → Crie:
   - "Visitantes que ligaram" (phone_click)
   - "Formulário enviado" (form_submit)
   - "Visitantes página Carpentry"

---

## 📋 PASSO 7 - Relatórios Importantes

### Reports para Monitorar Semanalmente

**1. Acquisition Overview**
```
Reports → Acquisition → Overview

Mostra:
- Origem do tráfego (Google, Direct, Social)
- Canais de marketing efetivos
```

**2. Pages and Screens**
```
Reports → Engagement → Pages and screens

Mostra:
- Páginas mais visitadas
- Tempo médio em página
```

**3. Events**
```
Reports → Engagement → Events

Mostra:
- phone_click (quantas vezes ligaram)
- form_submit (quantos formulários)
- cta_click (engajamento com botões)
```

**4. User Acquisition**
```
Reports → Acquisition → User acquisition

Mostra:
- Como novos usuários encontraram o site
- Google Search, Social Media, etc.
```

---

## 📊 MÉTRICAS IMPORTANTES

### KPIs para Acompanhar

**Diário:**
- Usuários ativos
- Pageviews
- Conversões (phone_click + form_submit)

**Semanal:**
- Origem de tráfego
- Taxa de rejeição
- Tempo médio no site
- Páginas por sessão

**Mensal:**
- Crescimento de usuários
- ROI de marketing (se rodar anúncios)
- Metas de conversão

---

## 🎯 OBJETIVOS SUGERIDOS

Configure metas no GA4:

### Meta 1: Engajamento
- **Nome:** "Engaged Session"
- **Tipo:** Padrão
- **Condição:** Sessão > 10 segundos

### Meta 2: Conversão - Ligação
- **Nome:** "Phone Call"
- **Tipo:** Evento
- **Evento:** phone_click

### Meta 3: Conversão - Formulário
- **Nome:** "Contact Form"
- **Tipo:** Evento
- **Evento:** form_submit

---

## 🔒 PRIVACIDADE & GDPR

### Adicionar Cookie Consent (Opcional)

Se tiver visitantes da Europa, adicione banner de cookies:

**Arquivo:** `index.html` (antes do `</body>`)

```html
<!-- Cookie Consent -->
<div id="cookie-consent" style="position: fixed; bottom: 0; left: 0; right: 0; background: #2d5016; color: white; padding: 20px; text-align: center; z-index: 9999; display: none;">
    <p style="margin: 0 0 10px;">
        We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.
        <a href="#" style="color: #C9A86A;">Learn more</a>
    </p>
    <button onclick="acceptCookies()" style="background: #C9A86A; color: #2d5016; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px; font-weight: bold;">
        Accept
    </button>
</div>

<script>
function acceptCookies() {
    localStorage.setItem('cookieConsent', 'true');
    document.getElementById('cookie-consent').style.display = 'none';
    // Ativar GA4 após consentimento
    gtag('consent', 'update', {
        'analytics_storage': 'granted'
    });
}

// Mostrar banner se não aceitou ainda
if (!localStorage.getItem('cookieConsent')) {
    document.getElementById('cookie-consent').style.display = 'block';
}
</script>
```

---

## 📱 App Google Analytics (Monitoramento Mobile)

**Download:**
- iOS: https://apps.apple.com/app/google-analytics/id881599038
- Android: https://play.google.com/store/apps/details?id=com.google.android.apps.giant

**Benefícios:**
- Ver estatísticas em tempo real
- Notificações de picos de tráfego
- Relatórios rápidos no celular

---

## 🆘 TROUBLESHOOTING

### Problema: Não vejo dados no Analytics

**Soluções:**
1. Aguarde 24-48h (dados podem demorar)
2. Verifique código instalado (view source)
3. Teste em Realtime (deve ser instantâneo)
4. Desative AdBlocker

### Problema: Eventos não rastreiam

**Soluções:**
1. Abra Console (F12) → procure erros
2. Verifique se `gtag` está definido: `console.log(typeof gtag)`
3. Teste eventos manualmente:
   ```javascript
   gtag('event', 'test', {'event_category': 'test'});
   ```

---

## ✅ CHECKLIST FINAL

Após configurar Analytics:

- [ ] Measurement ID adicionado ao site
- [ ] Código testado no Realtime
- [ ] Eventos customizados funcionando
- [ ] Conversões marcadas
- [ ] App mobile instalado (opcional)
- [ ] Relatórios favoritos salvos
- [ ] Alertas configurados
- [ ] Privacy policy atualizada

---

**Configurado por:** Claude AI
**Data:** 19 de Novembro de 2024
**Versão GA:** Google Analytics 4 (GA4)

🌿 *Track your success with data*
