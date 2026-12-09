import './styles.css'

const PRICING = {
  basic: { label: 'Plano Básico', price: 45.9, description: 'Pizzas à vontade com sabores básicos para celebrar sem complicação.' },
  premium: { label: 'Plano Premium', price: 55.9, description: 'Sabores Premium, entradas e doces para uma experiência mais completa.' },
  drinks: 15,
  waiter: 200,
  minimumGuests: 20,
}

// Informe aqui o WhatsApp comercial com DDI e DDD, somente números. Ex.: 5511999999999
const BUSINESS_WHATSAPP = '5511985360160'

const state = {
  plan: 'basic',
  guests: 20,
  drinks: false,
  waiters: 0,
  travelFee: 0,
  customerName: '',
  eventDate: '',
  eventAddress: '',
}

const money = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const numberValue = (value, fallback = 0) => Math.max(0, Number(value) || fallback)

function estimate() {
  const base = PRICING[state.plan].price * state.guests
  const drinks = state.drinks ? PRICING.drinks * state.guests : 0
  const waiters = state.waiters * PRICING.waiter
  const travel = state.travelFee
  const total = base + drinks + waiters + travel
  return { base, drinks, waiters, travel, total, perGuest: total / state.guests }
}

function render() {
  const result = estimate()
  const plan = PRICING[state.plan]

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
                <a class="button button-primary" href="#orcamento">Calcule seu evento <span>↗</span></a>
                <a class="text-link" href="#planos">Ver planos <span>↓</span></a>
              </div>
              <div class="hero-notes">
                <div><strong>20</strong><span>pessoas<br />mínimo</span></div>
                <div><strong>R$ 45,90</strong><span>a partir de<br />por pessoa</span></div>
                <div><strong>+ região</strong><span>taxa de<br />deslocamento</span></div>
              </div>
            </div>

            <div class="quote-card" id="orcamento">
              <div class="quote-card-heading">
                <div>
                  <p class="card-kicker">Simulador rápido</p>
                  <h2>Monte seu orçamento</h2>
                </div>
                <span class="card-number">02</span>
              </div>
              <div class="form-block">
                <label class="input-label">Escolha o plano</label>
                <div class="plan-switcher" role="radiogroup" aria-label="Planos">
                  <button class="plan-option ${state.plan === 'basic' ? 'active' : ''}" data-plan="basic" role="radio" aria-checked="${state.plan === 'basic'}">
                    <span>Básico</span><strong>${money(PRICING.basic.price)}<small>/ pessoa</small></strong>
                  </button>
                  <button class="plan-option ${state.plan === 'premium' ? 'active' : ''}" data-plan="premium" role="radio" aria-checked="${state.plan === 'premium'}">
                    <span>Premium</span><strong>${money(PRICING.premium.price)}<small>/ pessoa</small></strong>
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
                <label class="field"><span class="input-label">Garçons opcionais</span><span class="field-control"><input id="waiters" type="number" min="0" step="1" value="${state.waiters}" inputmode="numeric" /><small>${money(PRICING.waiter)} cada</small></span></label>
              </div>
              <label class="check-row">
                <input id="drinks" type="checkbox" ${state.drinks ? 'checked' : ''} />
                <span class="fake-check"></span>
                <span><strong>Adicionar bebidas</strong><small>+ ${money(PRICING.drinks)} por pessoa · opcional</small></span>
              </label>
              <div class="travel-note"><span class="travel-note-icon">✦</span><span><strong>Deslocamento conforme a região</strong><small>O custo será informado de acordo com o local do evento e não entra nesta estimativa.</small></span></div>
              <div class="estimate-total">
                <div class="estimate-label"><span>Estimativa do evento</span><small>${state.guests} pessoas · ${plan.label.replace('Plano ', '')}${state.drinks ? ' · com bebidas' : ''}${state.waiters ? ` · ${state.waiters} garçom${state.waiters > 1 ? 's' : ''}` : ''}</small></div>
                <strong>${money(result.total)}</strong>
              </div>
              <div class="estimate-detail"><span>${money(result.perGuest)} por pessoa</span><span>deslocamento conforme região</span></div>
              <p class="disclaimer">Estimativa inicial. O valor final depende da confirmação da data, local e taxa de deslocamento conforme a região.</p>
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
                <div class="price"><strong>R$ 45<sup>,90</sup></strong><span>por pessoa</span></div>
                <div class="plan-rule"></div>
                <ul><li>Pizzas à vontade durante o evento</li><li>Até 6 sabores diferentes</li><li>Evento de até 3 horas · bebidas opcionais</li></ul>
                <button class="plan-cta" data-plan="basic">Selecionar básico <span>↗</span></button>
              </article>
              <article class="plan-card premium-card">
                <div class="plan-card-top"><span class="plan-index">02 / 02</span><span class="plan-tag featured">Mais escolhido</span></div>
                <h3>Premium</h3><p>${PRICING.premium.description}</p>
                <div class="price"><strong>R$ 55<sup>,90</sup></strong><span>por pessoa</span></div>
                <div class="plan-rule"></div>
                <ul><li>Pizzas à vontade + sabores Premium</li><li>Entradas: patê de gorgonzola e bruschetta</li><li>Doces e garçons opcionais</li></ul>
                <button class="plan-cta" data-plan="premium">Selecionar premium <span>↗</span></button>
              </article>
            </div>
            <div class="addons-strip"><div class="addons-title"><span class="plus-mark">+</span><strong>Adicionais que acompanham<br />o seu formato</strong></div><div><span class="addon-value">R$ 15,00</span><small>por pessoa com bebida</small></div><div><span class="addon-value">R$ 200,00</span><small>por garçom contratado</small></div><div><span class="addon-value">Conforme região</span><small>custo de deslocamento</small></div></div>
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
              <div class="step"><span class="step-number">01</span><h3>Conte o seu plano</h3><p>Informe a data, o local e a quantidade de convidados. Comece pelo simulador para ter uma primeira estimativa.</p></div>
              <div class="step"><span class="step-number">02</span><h3>Personalize o formato</h3><p>Escolha entre Básico ou Premium e inclua bebidas e garçons conforme o perfil do seu evento.</p></div>
              <div class="step"><span class="step-number">03</span><h3>Receba a proposta</h3><p>Confirmamos disponibilidade, deslocamento conforme a região e os detalhes para o seu orçamento fechado.</p></div>
            </div>
            <div class="region-banner"><div class="region-symbol">✦</div><div><p class="card-kicker">Onde a festa acontece</p><h3>Atendimento em toda a região.</h3><p>O deslocamento será custeado de acordo com a região onde o seu evento acontecer.</p></div><a class="button button-dark" href="#contato">Falar sobre meu evento <span>↗</span></a></div>
          </div>
        </section>

        <section class="contact-section" id="contato">
          <div class="container contact-grid">
            <div class="contact-copy"><p class="eyebrow light"><span>06</span> Vamos colocar essa festa de pé?</p><h2>Seu evento tem uma história.<br /><em>Vamos servir a próxima.</em></h2><p>Preencha os dados principais e use a estimativa como ponto de partida para a sua conversa com a Ide Pizzas Eventos.</p><div class="contact-stamp">IDE<br /><span>PIZZAS<br />EVENTOS</span></div></div>
            <form class="contact-form" id="contactForm">
              <div class="form-heading"><span>Solicite uma proposta</span><span>06</span></div>
              <label>Seu nome<input required name="name" type="text" placeholder="Como podemos chamar você?" /></label>
              <div class="form-row"><label>Data prevista<input required name="date" type="date" /></label><label>Cidade / local<input required name="location" type="text" placeholder="Onde será o evento?" /></label></div>
              <div class="form-row"><label>Tipo de evento<input name="event" type="text" placeholder="Aniversário, casamento..." /></label><label>Convidados<input name="guests" type="number" min="${PRICING.minimumGuests}" value="${state.guests}" /></label></div>
              <label>Observações<textarea name="notes" rows="3" placeholder="Conte um pouco mais sobre o seu evento"></textarea></label>
              <button class="button button-light" type="submit">Preparar minha solicitação <span>↗</span></button>
              <p class="form-feedback" aria-live="polite"></p>
            </form>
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
    updateEstimateOnly()
  })
  document.querySelector('#waiters')?.addEventListener('input', (event) => {
    state.waiters = Math.floor(numberValue(event.target.value))
    event.target.value = state.waiters
    updateEstimateOnly()
  })
  document.querySelector('#drinks')?.addEventListener('change', (event) => {
    state.drinks = event.target.checked
    updateEstimateOnly()
  })
  document.querySelector('#customerName')?.addEventListener('input', (event) => { state.customerName = event.target.value })
  document.querySelector('#eventDate')?.addEventListener('input', (event) => { state.eventDate = event.target.value })
  document.querySelector('#eventAddress')?.addEventListener('input', (event) => { state.eventAddress = event.target.value })
  document.querySelector('#whatsappQuote')?.addEventListener('click', sendWhatsAppQuote)

  document.querySelector('#contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault()
    const feedback = event.currentTarget.querySelector('.form-feedback')
    feedback.textContent = 'Sua solicitação foi preparada. Agora é só conectar este formulário ao canal de atendimento da Ide Pizzas Eventos.'
    feedback.classList.add('show')
  })
}

function formatDate(value) {
  if (!value) return 'A definir'
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' }).format(new Date(`${value}T12:00:00`))
}

function buildQuoteMessage() {
  const result = estimate()
  const plan = PRICING[state.plan]
  const drinksLine = state.drinks ? `Com bebidas (+${money(PRICING.drinks)} por pessoa)` : 'Sem bebidas'
  const waitersLine = state.waiters ? `${state.waiters} garçom${state.waiters > 1 ? 's' : ''} (+${money(result.waiters)})` : 'Sem garçons'
  return `Olá! Gostaria de solicitar um orçamento para meu evento na Ide Pizzas Eventos.\n\n*DADOS DO EVENTO*\nNome: ${state.customerName || 'Não informado'}\nData prevista: ${formatDate(state.eventDate)}\nEndereço: ${state.eventAddress || 'A definir'}\nQuantidade: ${state.guests} pessoas\n\n*PLANO E ADICIONAIS*\nPlano: ${plan.label} — ${money(plan.price)} por pessoa\n${drinksLine}\n${waitersLine}\nDeslocamento: custeado conforme a região\n\n*ESTIMATIVA*\nValor por pessoa: ${money(result.perGuest)}\nValor estimado do evento: ${money(result.total)}\n\nAguardo a confirmação da disponibilidade e da proposta final. Obrigado!`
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

function updateEstimateOnly() {
  const result = estimate()
  const plan = PRICING[state.plan]
  const total = document.querySelector('.estimate-total strong')
  const perGuest = document.querySelector('.estimate-detail span')
  const details = document.querySelector('.estimate-label small')
  const travelText = document.querySelector('.estimate-detail span:last-child')
  if (total) total.textContent = money(result.total)
  if (perGuest) perGuest.textContent = `${money(result.perGuest)} por pessoa`
  if (details) details.textContent = `${state.guests} pessoas · ${plan.label.replace('Plano ', '')}${state.drinks ? ' · com bebidas' : ''}${state.waiters ? ` · ${state.waiters} garçom${state.waiters > 1 ? 's' : ''}` : ''}`
  if (travelText) travelText.textContent = 'deslocamento conforme região'
  const contactGuests = document.querySelector('input[name="guests"]')
  if (contactGuests) contactGuests.value = state.guests
}

render()
