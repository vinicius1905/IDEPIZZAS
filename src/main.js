import './styles.css'

const PRICING = {
  basic: { label: 'Plano Básico', description: 'Pizzas à vontade com sabores básicos para celebrar sem complicação.' },
  premium: { label: 'Plano Premium', description: 'Sabores Premium, entradas e doces para uma experiência mais completa.' },
  minimumGuests: 20,
}

// Informe aqui o WhatsApp comercial com DDI e DDD, somente números. Ex.: 5511999999999
const BUSINESS_WHATSAPP = '5511985360160'

const state = {
  plan: 'basic',
  guests: 20,
  drinks: false,
  waiters: 0,
  customerName: '',
  eventDate: '',
  eventAddress: '',
}

const numberValue = (value, fallback = 0) => Math.max(0, Number(value) || fallback)

function render() {
  document.querySelector('#app').innerHTML = `
    <div class="site-shell">
      <div class="topbar">
        <div class="container topbar-inner">
          <span class="status-dot"></span>
          <span>Buffet de pizza para eventos</span>
          <span class="topbar-separator">•</span>
          <span>Atendimento em toda a região</span>
        </div>
      </div>

      <header class="header">
        <div class="container header-inner">
          <a class="brand" href="#inicio" aria-label="Ide Pizzas Eventos - início">
            <img src="/logo-ide-pizzas.jpeg" alt="Logo Ide Pizzas Eventos" />
            <span class="brand-name">IDE <strong>PIZZAS</strong><small>EVENTOS</small></span>
          </a>
          <nav class="nav" aria-label="Navegação principal">
            <a href="#planos">Planos</a>
            <a href="#cardapio">Cardápio</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#orcamento">Orçamento</a>
          </nav>
          <a class="button button-small button-outline" href="#orcamento">Montar orçamento <span>↗</span></a>
        </div>
      </header>

      <main>
        <section class="hero" id="inicio">
          <div class="hero-grain"></div>
          <div class="container hero-grid">
            <div class="hero-copy reveal">
              <p class="eyebrow"><span>01</span> Seu evento começa pela escolha certa</p>
              <h1>Pizza quente.<br /><em>Evento leve.</em><br />Orçamento claro.</h1>
              <p class="hero-lede">Um buffet de pizza artesanal para você aproveitar a celebração enquanto a gente cuida do sabor, do serviço e da experiência dos seus convidados. Massa de longa fermentação, estilo napolitano e ingredientes selecionados.</p>
              <div class="hero-actions">
                <a class="button button-primary" href="#orcamento">Solicite sua proposta <span>↗</span></a>
                <a class="text-link" href="#planos">Ver planos <span>↓</span></a>
              </div>
              <div class="hero-notes">
                <div><strong>20</strong><span>pessoas<br />mínimo</span></div>
                <div><strong>3 horas</strong><span>tempo de<br />evento</span></div>
                <div><strong>+ região</strong><span>taxa de<br />deslocamento</span></div>
              </div>
            </div>

            <div class="quote-card" id="orcamento">
              <div class="quote-card-heading">
                <div>
                  <p class="card-kicker">Simulador rápido</p>
                  <h2>Solicite sua proposta</h2>
                </div>
                <span class="card-number">02</span>
              </div>
              <div class="form-block">
                <label class="input-label">Escolha o plano</label>
                <div class="plan-switcher" role="radiogroup" aria-label="Planos">
                  <button class="plan-option ${state.plan === 'basic' ? 'active' : ''}" data-plan="basic" role="radio" aria-checked="${state.plan === 'basic'}">
                    <span>Básico</span><strong>Ver inclusões</strong>
                  </button>
                  <button class="plan-option ${state.plan === 'premium' ? 'active' : ''}" data-plan="premium" role="radio" aria-checked="${state.plan === 'premium'}">
                    <span>Premium</span><strong>Ver inclusões</strong>
                  </button>
                </div>
              </div>
              <div class="proposal-fields">
                <label class="proposal-field proposal-field-wide"><span class="input-label">Seu nome</span><input id="customerName" type="text" value="${state.customerName}" placeholder="Como podemos chamar você?" /></label>
                <label class="proposal-field"><span class="input-label">Data prevista</span><input id="eventDate" type="date" value="${state.eventDate}" /></label>
                <label class="proposal-field"><span class="input-label">Endereço do evento</span><input id="eventAddress" type="text" value="${state.eventAddress}" placeholder="Cidade e endereço" /></label>
              </div>
              <div class="form-row">
                <label class="field"><span class="input-label">Quantidade de pessoas</span><span class="field-control"><input id="guests" type="number" min="${PRICING.minimumGuests}" step="1" value="${state.guests}" inputmode="numeric" /><small>mín. ${PRICING.minimumGuests}</small></span></label>
                <label class="field"><span class="input-label">Garçons opcionais</span><span class="field-control"><input id="waiters" type="number" min="0" step="1" value="${state.waiters}" inputmode="numeric" /><small>quantidade</small></span></label>
              </div>
              <label class="check-row">
                <input id="drinks" type="checkbox" ${state.drinks ? 'checked' : ''} />
                <span class="fake-check"></span>
                <span><strong>Adicionar bebidas</strong><small>opcional · informar no pedido</small></span>
              </label>
              <div class="travel-note"><span class="travel-note-icon">✦</span><span><strong>Deslocamento conforme a região</strong><small>Será informado pelo atendimento de acordo com o local do evento.</small></span></div>
              <div class="quote-info"><strong>Valores e combos são definidos pelo atendimento.</strong><span>A proposta final será montada pela equipe conforme o plano, adicionais, data e região do evento.</span></div>
              <button class="button button-whatsapp" id="whatsappQuote" type="button">Enviar orçamento pelo WhatsApp <span>↗</span></button>
              <p class="whatsapp-feedback" id="whatsappFeedback" aria-live="polite"></p>
            </div>
          </div>
          <div class="scroll-cue"><span></span> role para conhecer</div>
        </section>

        <section class="section plans-section" id="planos">
          <div class="container">
            <div class="section-intro split-intro">
              <div><p class="eyebrow"><span>03</span> Planos para celebrar</p><h2>Escolha o ritmo<br /><em>da sua festa.</em></h2></div>
              <p>Do buffet de pizza essencial ao pacote mais completo, você escolhe o formato que combina com o seu momento. E, se quiser, adiciona bebidas e garçons ao seu orçamento.</p>
            </div>
            <div class="plans-grid">
              <article class="plan-card basic-card">
                <div class="plan-card-top"><span class="plan-index">01 / 02</span><span class="plan-tag">Essencial</span></div>
                <h3>Básico</h3><p>${PRICING.basic.description}</p>
                <div class="price-note">Consulte as combinações disponíveis</div>
                <div class="plan-rule"></div>
                <ul><li>Pizzas à vontade durante o evento</li><li>Até 6 sabores diferentes</li><li>Evento de até 3 horas · bebidas opcionais</li></ul>
                <button class="plan-cta" data-plan="basic">Selecionar básico <span>↗</span></button>
              </article>
              <article class="plan-card premium-card">
                <div class="plan-card-top"><span class="plan-index">02 / 02</span><span class="plan-tag featured">Mais escolhido</span></div>
                <h3>Premium</h3><p>${PRICING.premium.description}</p>
                <div class="price-note">Consulte as combinações disponíveis</div>
                <div class="plan-rule"></div>
                <ul><li>Pizzas à vontade + sabores Premium</li><li>Entradas: patê de gorgonzola e bruschetta</li><li>Doces e garçons opcionais</li></ul>
                <button class="plan-cta" data-plan="premium">Selecionar premium <span>↗</span></button>
              </article>
            </div>
            <div class="addons-strip"><div class="addons-title"><span class="plus-mark">+</span><strong>Adicionais disponíveis<br />conforme o seu evento</strong></div><div><span class="addon-value">Bebidas</span><small>opcional</small></div><div><span class="addon-value">Garçons</span><small>opcional</small></div><div><span class="addon-value">Deslocamento</span><small>conforme região</small></div></div>
          </div>
        </section>

        <section class="section menu-section" id="cardapio">
          <div class="container">
            <div class="section-intro split-intro"><div><p class="eyebrow"><span>04</span> O sabor da experiência</p><h2>Um cardápio<br /><em>feito à mão.</em></h2></div><p>Nossas pizzas são preparadas de forma artesanal, com massa de longa fermentação, bordas altas e aeradas, crocantes por fora e macias por dentro.</p></div>
            <div class="menu-grid">
              <article class="menu-card menu-basic"><div class="menu-card-head"><span class="menu-kicker">Sabores</span><span class="menu-label">Básico</span></div><p>Muçarela · Calabresa · Margherita · Portuguesa · Bacon · Peito de peru · Baiana · Frango com bacon · Milho com bacon · Caipira · Brócolis · Alho</p></article>
              <article class="menu-card menu-premium"><div class="menu-card-head"><span class="menu-kicker">Sabores</span><span class="menu-label">Premium</span></div><p>Dona Tereza · Palmito · Pepperoni · Carne seca com abóbora · Brie com geleia · Frango com Catupiry · 4 queijos · 5 queijos</p><div class="menu-extra"><strong>Entradas inclusas</strong><span>Patê de gorgonzola · Bruschetta</span></div></article>
              <article class="menu-card menu-sweets"><div class="menu-card-head"><span class="menu-kicker">Para fechar</span><span class="menu-label">Doces</span></div><p><strong>Básicos:</strong> Romeu e Julieta · Brigadeiro · Delícia de uva · Brigadeiro com banana</p><p><strong>Premium:</strong> Nutella · Prestígio · Banoffe · Kinder Bueno</p></article>
            </div>
            <div class="structure-strip"><div><span class="structure-icon">⌂</span><strong>Estrutura necessária</strong></div><p>Preparamos massa e ingredientes em nossa cozinha. Para assar no evento, precisamos de tomadas padrão brasileiro <strong>20A / 220V</strong> e uma bancada para apoio.</p><span class="structure-note">Consumo no local<br />durante o evento</span></div>
          </div>
        </section>

        <section class="section experience-section" id="como-funciona">
          <div class="container">
            <div class="section-intro split-intro experience-intro"><div><p class="eyebrow"><span>05</span> Do primeiro contato ao brinde</p><h2>Você escolhe.<br /><em>A gente realiza.</em></h2></div><p>Um processo direto para deixar a contratação simples e a experiência dos seus convidados inesquecível.</p></div>
            <div class="steps-grid">
              <div class="step"><span class="step-number">01</span><h3>Conte o seu plano</h3><p>Informe a data, o local e a quantidade de convidados. Comece pelo formulário para solicitar sua proposta.</p></div>
              <div class="step"><span class="step-number">02</span><h3>Personalize o formato</h3><p>Escolha entre Básico ou Premium e inclua bebidas e garçons conforme o perfil do seu evento.</p></div>
              <div class="step"><span class="step-number">03</span><h3>Receba a proposta</h3><p>Confirmamos disponibilidade, deslocamento conforme a região e os detalhes para o seu orçamento fechado.</p></div>
            </div>
            <div class="region-banner"><div class="region-symbol">✦</div><div><p class="card-kicker">Onde a festa acontece</p><h3>Atendimento em toda a região.</h3><p>O deslocamento será custeado de acordo com a região onde o seu evento acontecer.</p></div><a class="button button-dark" href="#orcamento">Montar minha solicitação <span>↗</span></a></div>
          </div>
        </section>

      </main>
      <footer class="footer"><div class="container footer-inner"><div class="footer-brand"><span class="footer-mark">IDE</span><span>Ide Pizzas Eventos</span></div><p>Buffet de pizza para celebrar em toda a região.</p><span>© 2026 Ide Pizzas Eventos</span></div></footer>
    </div>
  `

  bindEvents()
}

function bindEvents() {
  document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      state.plan = button.dataset.plan
      render()
      if (button.closest('.plan-card')) document.querySelector('#orcamento')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  })

  document.querySelector('#guests')?.addEventListener('input', (event) => {
    state.guests = Math.max(PRICING.minimumGuests, Math.floor(numberValue(event.target.value, PRICING.minimumGuests)))
    event.target.value = state.guests
  })
  document.querySelector('#waiters')?.addEventListener('input', (event) => {
    state.waiters = Math.floor(numberValue(event.target.value))
    event.target.value = state.waiters
  })
  document.querySelector('#drinks')?.addEventListener('change', (event) => {
    state.drinks = event.target.checked
  })
  document.querySelector('#customerName')?.addEventListener('input', (event) => { state.customerName = event.target.value })
  document.querySelector('#eventDate')?.addEventListener('input', (event) => { state.eventDate = event.target.value })
  document.querySelector('#eventAddress')?.addEventListener('input', (event) => { state.eventAddress = event.target.value })
  document.querySelector('#whatsappQuote')?.addEventListener('click', sendWhatsAppQuote)

}

function formatDate(value) {
  if (!value) return 'A definir'
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' }).format(new Date(`${value}T12:00:00`))
}

function buildQuoteMessage() {
  const plan = PRICING[state.plan]
  const drinksLine = state.drinks ? 'Com bebidas' : 'Sem bebidas'
  const waitersLine = state.waiters ? `${state.waiters} garçom${state.waiters > 1 ? 's' : ''}` : 'Sem garçons'
  return `Olá! Gostaria de solicitar uma proposta para meu evento na Ide Pizzas Eventos.\n\n*DADOS DO EVENTO*\nNome: ${state.customerName || 'Não informado'}\nData prevista: ${formatDate(state.eventDate)}\nEndereço: ${state.eventAddress || 'A definir'}\nQuantidade: ${state.guests} pessoas\n\n*PLANO E ADICIONAIS*\nPlano escolhido: ${plan.label}\nBebidas: ${drinksLine}\nGarçons: ${waitersLine}\nDeslocamento: custeado conforme a região\n\n*OBSERVAÇÃO*\nGostaria de receber as opções de combos e o orçamento final conforme o plano e os adicionais escolhidos. Obrigado!`
}

async function sendWhatsAppQuote() {
  const feedback = document.querySelector('#whatsappFeedback')
  const message = buildQuoteMessage()
  if (BUSINESS_WHATSAPP) {
    window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    feedback.textContent = 'Abrindo o WhatsApp com o orçamento preenchido.'
  } else {
    try {
      await navigator.clipboard.writeText(message)
      feedback.textContent = 'Mensagem de orçamento copiada. Configure o número comercial para abrir o WhatsApp automaticamente.'
    } catch {
      feedback.textContent = 'Configure o número comercial para abrir o WhatsApp automaticamente.'
    }
  }
  feedback.classList.add('show')
}

render()
