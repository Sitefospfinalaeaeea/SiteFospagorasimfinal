import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Users, Target, Heart, Shield } from 'lucide-react';
import HeroCarousel from './components/HeroCarousel';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Carousel images configuration - Edit here to change images, timing, and 3D effect intensity
  const carouselImages = [
    {
      src: "https://i.ibb.co/fZ2YBTZ/Banner-1.png",
      alt: "Banner 1",
      title: "",
      subtitle: ""
    },
    {
      src: "https://i.ibb.co/LXHWhyVW/Banner-3.png",
      alt: "Banner 3",
      title: "",
      subtitle: ""
    },
    {
      src: "https://i.ibb.co/yFWdrzCm/Banner-2.png",
      alt: "Banner 2",
      title: "",
      subtitle: ""
    }
  ];

  const treinamentos = [
    {
      title: "Não desista de seus filhos!",
      description: "4 Chaves espirituais para tirar Seus Filhos, da rebeldia, da frieza com você, e quebrar as cadeias malignas que os aprisionam.",
      highlight: true,
      image: "https://i.ibb.co/LXHWhyVW/Banner-3.png"
    },
    {
      title: "Evangelismo Com Poder",
      description: "Conheça as ações que levaram uma Igreja em um ano alcançar 06 mil vidas para Cristo.",
      highlight: false,
      image: "https://i.ibb.co/fZ2YBTZ/Banner-1.png"
    },
    {
      title: "Treinamento de Batalha Espiritual",
      description: "Os elementos chaves para blindar sua casa e sua família contra as forças malignas.",
      highlight: false,
      image: "https://i.ibb.co/yFWdrzCm/Banner-2.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white text-gray-800 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <img 
                src="https://i.ibb.co/5WCTs4MT/Nova-logo-site.png" 
                alt="Instituto FOSP" 
                className="h-12 w-auto"
              />
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium cursor-pointer">INÍCIO</a>
              <a href="#sobre" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">SOBRE NÓS</a>
              <a href="#treinamentos" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">TREINAMENTOS</a>
              <a href="#missao" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">MISSÃO</a>
              <a href="#publicacoes" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">PUBLICAÇÕES</a>
              <a href="#contato" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">CONTATO</a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4">
                <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium cursor-pointer">INÍCIO</a>
                <a href="#sobre" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">SOBRE NÓS</a>
                <a href="#treinamentos" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">TREINAMENTOS</a>
                <a href="#missao" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">MISSÃO</a>
                <a href="#publicacoes" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">PUBLICAÇÕES</a>
                <a href="#contato" className="text-[#3c9a76] hover:text-[#43a879] transition-colors font-medium">CONTATO</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section with 3D Carousel */}
      <div>
        <HeroCarousel 
        images={carouselImages}
        autoplayDelay={5000}
        transitionDuration={500}
        showText={false}
        showButton={false}
      />
      </div>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#004a63] to-[#0f464e] bg-clip-text text-transparent">
                Sobre nós
              </h2>
            </div>

            {/* Cards Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* Card 1 - Origin Story */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#004a63] to-[#43a879] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-xl">1</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#004a63]">O Nascimento do Instituto</h3>
                </div>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>O Instituto FOSP nasceu no campo de batalha, onde a guerra não é contra carne e sangue, mas contra principados e potestades.</p>
                  <p>Ali, vimos vidas sendo arrancadas das garras do inferno… mas também vimos algo que nos cortou o coração:</p>
                  <p className="font-semibold text-[#0f464e]">O número de desviados era tão grande quanto, ou maior, que o de pessoas que ainda não haviam conhecido a Cristo.</p>
                </div>
              </div>

              {/* Card 2 - The Reality */}
              <div className="bg-gradient-to-br from-[#0f464e] to-[#174e61] rounded-2xl p-8 shadow-xl text-white hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#43a879] to-white rounded-full flex items-center justify-center mr-4">
                    <span className="text-[#0f464e] font-bold text-xl">2</span>
                  </div>
                  <h3 className="text-2xl font-bold">A Realidade Dolorosa</h3>
                </div>
                <div className="space-y-4 leading-relaxed">
                  <p>Eram pais com lágrimas nos olhos… famílias em pedaços…</p>
                  <p>E uma multidão de adolescentes e jovens sendo destruídos dentro de suas próprias casas.</p>
                </div>
              </div>
            </div>

            {/* Central Mission Card */}
            <div className="bg-gradient-to-r from-[#43a879] to-[#2d8a5a] rounded-2xl p-10 shadow-2xl text-white mb-12 text-center">
              <h3 className="text-3xl font-bold mb-6">Foi nesse cenário que entendemos nosso chamado</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚔️</span>
                  </div>
                  <p className="font-semibold">Levantar um exército de famílias preparadas para lutar e vencer</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <p className="font-semibold">Treinar cristãos com as armas espirituais certas</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏠</span>
                  </div>
                  <p className="font-semibold">Proteger lares para que nunca mais sejam aprisionados pelo poder das trevas</p>
                </div>
              </div>
            </div>

            {/* Bottom Cards */}
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* Card 3 - Formation */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#004a63] to-[#43a879] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-xl">3</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#004a63]">Nossa Formação</h3>
                </div>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>O FOSP foi forjado na palavra de Deus, em madrugadas de oração, jejuns profundos, e treinamentos de guerra espiritual.</p>
                  <p className="font-semibold text-[#0f464e]">Aqui, formamos guerreiros prontos para:</p>
                  <ul className="space-y-2 pl-4">
                    <li className="flex items-center"><span className="text-[#43a879] mr-2">•</span> Resistir e derrotar as forças das trevas</li>
                    <li className="flex items-center"><span className="text-[#43a879] mr-2">•</span> Blindar seus filhos contra as armadilhas do inimigo</li>
                    <li className="flex items-center"><span className="text-[#43a879] mr-2">•</span> Restaurar famílias e viver a vida abundante que Jesus prometeu</li>
                  </ul>
                </div>
              </div>

              {/* Card 4 - Mission */}
              <div className="bg-gradient-to-br from-[#004a63] to-[#0f464e] rounded-2xl p-8 shadow-xl text-white hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#43a879] to-white rounded-full flex items-center justify-center mr-4">
                    <span className="text-[#004a63] font-bold text-xl">4</span>
                  </div>
                  <h3 className="text-2xl font-bold">Missão Divina</h3>
                </div>
                <div className="space-y-4 leading-relaxed">
                  <p className="text-xl font-bold">Esta não é uma obra de homens. É missão de Deus.</p>
                  <p>E este é o seu chamado: Levante-se, equipe-se, lute e vença.</p>
                  <p>Porque no Instituto FOSP, você e sua casa serão preparados para permanecer de pé… até a vitória final.</p>
                </div>
              </div>
            </div>

            {/* Final Statement Card */}
            <div className="bg-gradient-to-r from-[#43a879] via-[#2d8a5a] to-[#004a63] rounded-2xl p-10 shadow-2xl text-white text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Aqui, sua casa se torna inabalável e sua fé, inquebrável.</h3>
            </div>

            {/* President Info Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-[#43a879]/20 text-center">
              <div className="w-20 h-1 bg-gradient-to-r from-[#43a879] to-[#004a63] mx-auto mb-6 rounded-full"></div>
              <p className="text-lg text-gray-700 italic leading-relaxed">
                <strong className="text-[#004a63] text-xl">Marcelo Moreno Gomes</strong> é cristão, casado, pai, e serve a Deus junto com sua família com dedicação e propósito. É fundador e Presidente do Instituto FOSP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Por que FOSP Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#004a63]">
                Por que FOSP?
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                O nome FOSP é uma sigla que representa os quatro fundamentos espirituais sobre os quais o Instituto foi edificado:
              </p>
            </div>

            {/* Four Pillars Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* FÉ */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 text-center cursor-pointer">
                <div className="w-16 h-16 bg-[#43a879] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-2xl">F</span>
                </div>
                <h3 className="text-2xl font-bold text-[#004a63] mb-4">FÉ</h3>
                <p className="text-gray-700 leading-relaxed">
                  A base inabalável que sustenta toda vitória espiritual. Sem fé é impossível agradar a Deus e vencer as batalhas invisíveis.
                </p>
              </div>

              {/* ORAÇÃO */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 text-center cursor-pointer">
                <div className="w-16 h-16 bg-[#43a879] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-2xl">O</span>
                </div>
                <h3 className="text-2xl font-bold text-[#004a63] mb-4">ORAÇÃO</h3>
                <p className="text-gray-700 leading-relaxed">
                  A arma mais poderosa do cristão. É através da oração que acessamos o trono da graça e movemos a mão de Deus.
                </p>
              </div>

              {/* SABEDORIA */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 text-center cursor-pointer">
                <div className="w-16 h-16 bg-[#43a879] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-2xl">S</span>
                </div>
                <h3 className="text-2xl font-bold text-[#004a63] mb-4">SABEDORIA</h3>
                <p className="text-gray-700 leading-relaxed">
                  Na Bíblia encontramos o discernimento que ilumina nossas escolhas; é pela sabedoria que vem de Deus que vivemos uma vida vitoriosa, usando-a como poderosa arma de ataque e de defesa.
                </p>
              </div>

              {/* PODER */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 text-center cursor-pointer">
                <div className="w-16 h-16 bg-[#43a879] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-2xl">P</span>
                </div>
                <h3 className="text-2xl font-bold text-[#004a63] mb-4">PODER</h3>
                <p className="text-gray-700 leading-relaxed">
                  A autoridade espiritual que vem do alto. O poder do Espírito Santo que nos capacita a vencer toda força das trevas.
                </p>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="bg-gradient-to-r from-[#43a879] to-[#2d8a5a] rounded-2xl p-10 shadow-2xl text-white text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Estes são os pilares que sustentam cada treinamento, cada ensinamento e cada vitória no Instituto FOSP.
              </h3>
              <p className="text-lg md:text-xl opacity-90">
                Quando você domina esses quatro fundamentos, sua família se torna inabalável diante de qualquer ataque espiritual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Publicações Section */}
      <section id="publicacoes" className="py-20 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#004a63' }}>Publicações</h2>
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-[#0f464e] to-[#174e61] bg-clip-text text-transparent mb-4">
                Grandes Colheitas: Milhares de Vidas Transformadas
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Testemunhos poderosos de como Deus está agindo em nossa geração.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Coluna de texto principal */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-blue-200">
                  <h4 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <div className="w-2 h-8 bg-gradient-to-b from-[#052e4e] to-[#0081e4] rounded-full mr-4"></div>
                    Mais de 12 mil vidas alcançadas para Cristo
                  </h4>
                  
                  <div className="space-y-4 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      Milhares de vidas rendidas a Cristo, famílias restauradas e corações transformados pelo Espírito Santo.
                    </p>
                    <p className="text-lg leading-relaxed">
                      O mesmo poder que transformou multidões também pode restaurar sua família.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[#0f464e] to-[#174e61] text-white p-8 rounded-xl">
                  <h4 className="text-xl font-bold mb-4">
                    O Instituto FOSP foi criado para te equipar
                  </h4>
                  <div className="space-y-4 leading-relaxed">
                    <p>
                      O Instituto FOSP nasceu no calor intenso e implacável das batalhas espirituais — um chamado vivo para salvar vidas e mudar destinos. Por quase duas décadas, temos avançado em múltiplas frentes evangelísticas, sempre servindo sob o pastoreio fiel de Igrejas locais, com trabalhos que marcaram histórias e tocaram gerações.
                    </p>
                    <p>
                      Nessa jornada, percebemos uma realidade alarmante: muitos dos alcançados já estavam desviados, especialmente adolescentes e jovens, reflexo de famílias feridas e lares destruídos.
                    </p>
                    <p>
                      Nossa missão é erguer um escudo contra essa destruição, treinando e capacitando famílias a manusearem as armas espirituais corretas, para proteger, restaurar e fortificar seus lares diante das investidas do inimigo.
                    </p>
                  </div>
                </div>

                {/* Fontes das publicações */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-blue-200">
                  <h5 className="text-lg font-bold text-slate-900 mb-4 text-center">Fontes Publicações:</h5>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <a href="https://www.guiame.com.br/gospel/missoes-acao-social/igreja-leva-mais-de-4-mil-pessoas-jesus-em-evangelismos-no-es-sedentos-por-deus.html" target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-[#0f464e] to-[#174e61] hover:from-[#0c3a3e] hover:to-[#134049] text-white px-4 py-2 rounded-lg text-sm transition-colors mb-2">
                        📍 Matéria Site GUIAME
                      </a>
                      <p className="text-xs text-gray-600">Clique aqui</p>
                    </div>
                    <div className="text-center">
                      <a href="https://www.instagram.com/p/C_5wpV5RHW8/?igsh=YW53dWFyY3NsdDVt" target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-[#0f464e] to-[#174e61] hover:from-[#0c3a3e] hover:to-[#134049] text-white px-4 py-2 rounded-lg text-sm transition-colors mb-2">
                        📍 Instagram: Assembleianos de valor
                      </a>
                      <p className="text-xs text-gray-600">Clique aqui</p>
                    </div>
                    <div className="text-center">
                      <a href="https://www.instagram.com/p/C_0PpBDonpb/?igsh=dXk0ZzQweXhqdW9s" target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-[#0f464e] to-[#174e61] hover:from-[#0c3a3e] hover:to-[#134049] text-white px-4 py-2 rounded-lg text-sm transition-colors mb-2">
                        📍 Matéria Guiame Instagram
                      </a>
                      <p className="text-xs text-gray-600">Clique aqui</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coluna da imagem */}
              <div className="lg:col-span-1 flex justify-center">
                <img 
                  src="https://i.ibb.co/F4FLw2zG/imagem-sess-o-publica-es.png" 
                  alt="Testemunhos de Transformação" 
                  className="w-full max-w-md rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treinamentos Section */}
      <section id="treinamentos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#004a63' }}>Treinamentos disponíveis</h2>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {treinamentos.map((treinamento, index) => (
              <div 
                key={index}
                className="overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105 bg-gradient-to-r from-[#0f464e] to-[#174e61] text-white"
              >
                {/* Banner Image */}
                <div className="w-full h-64 md:h-72 lg:h-80 overflow-hidden">
                  <img 
                    src={treinamento.image} 
                    alt={treinamento.title}
                    className="w-full h-full object-contain bg-gray-50"
                  />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm font-semibold text-[#43a879]">
                      Seminário
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{treinamento.title}</h3>
                  <p className="mb-6 leading-relaxed">{treinamento.description}</p>
                  <a 
                    href={`https://wa.me/5527992476875?text=${encodeURIComponent(
                      index === 0 
                        ? "Olá! Tenho interesse no treinamento 'Não desista de seus filhos!' - 4 Chaves espirituais para tirar Seus Filhos, da rebeldia, da frieza com você, e quebrar as cadeias malignas que os aprisionam. Gostaria de saber mais informações."
                        : index === 1 
                        ? "Olá! Tenho interesse no treinamento 'Evangelismo Com Poder' - Conheça as ações que levaram uma Igreja em um ano alcançar 06 mil vidas para Cristo. Gostaria de saber mais informações."
                        : "Olá! Tenho interesse no 'Treinamento de Batalha Espiritual' - Os elementos chaves para blindar sua casa e sua família contra as forças malignas. Gostaria de saber mais informações."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 px-6 rounded-lg font-bold transition-colors bg-white text-[#0f464e] hover:bg-gray-100 text-center"
                  >
                    SABER MAIS
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Missão Section */}
      <section id="missao" className="py-20 bg-[#0f464e] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 pt-12">
            <div className="flex justify-center mb-8">
              <img 
                src="https://i.ibb.co/5WCTs4MT/Nova-logo-site.png" 
                alt="Instituto FOSP" 
                className="h-16 md:h-20 w-auto brightness-0 invert"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#43a879] mb-4 flex items-center">
                  <Target className="w-6 h-6 mr-2" />
                  MISSÃO
                </h3>
                <p className="text-lg leading-relaxed">
                  Expandir o Reino de Deus sobre a terra, preparando os cristãos com as armas espirituais para proteger e 
                  restaurar suas famílias, para que todos cheguem juntos aos Céus.
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  Vivemos os últimos tempos, próximos do último e maior avivamento da história, mas também diante das mais 
                  cruéis e intensas investidas do inferno, especialmente contra as famílias e seus filhos. É urgente estar preparado.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#43a879] mb-4 flex items-center">
                  <Heart className="w-6 h-6 mr-2" />
                  NOSSA VISÃO E PROPÓSITO
                </h3>
                <p className="text-lg leading-relaxed mb-4">
                  Treinar a Igreja de Deus, pais, famílias, obreiros, líderes e jovens, no uso eficaz das armas espirituais, 
                  para que vivam uma vida vitoriosa, abundante e cheia da presença de Deus.
                </p>
                <h4 className="font-bold mb-4">Queremos que você seja capaz de:</h4>
                <ul className="space-y-2 pl-6">
                  <li>• Discernir as batalhas espirituais invisíveis que acontecem dentro da sua própria casa;</li>
                  <li>• Lutar com autoridade espiritual para libertar e restaurar seus filhos;</li>
                  <li>• Manusear corretamente as armas espirituais dadas por Deus, Fé, Oração, Sabedoria e Poder.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#43a879] mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-2" />
                  NO QUE CREMOS:
                </h3>
                <div className="space-y-4 text-lg leading-relaxed">
                  <p>
                    <strong>1.</strong> Cremos na inspiração divina, verbal e plenária da Bíblia Sagrada, reconhecendo-a como a única e infalível regra de fé e prática para a vida cristã e para a formação do caráter dos que seguem a Cristo (2Tm 3.14-17).
                  </p>
                  <p>
                    <strong>2.</strong> Cremos em um só Deus verdadeiro, eterno e soberano, que subsiste em três pessoas distintas — o Pai, o Filho e o Espírito Santo — iguais em poder, glória e majestade. Ele é o Criador de todas as coisas nos céus e na terra, visíveis e invisíveis, e criou o ser humano por um ato sobrenatural e imediato, e não por meio de evolução ou qualquer outro processo natural (Dt 6.4; Mt 28.19; Mc 12.29; Gn 1.1; 2.7; Hb 11.3; Ap 4.11).
                  </p>
                  <p>
                    <strong>3.</strong> Cremos no perdão dos pecados, na salvação plena e na justificação pela fé, disponíveis unicamente por meio do sacrifício de Jesus Cristo em nosso favor. Essa obra redentora é suficiente para restaurar o homem a Deus (At 10.43; Rm 10.13; 3.24-26; Hb 7.25; 5.9).
                  </p>
                  <p>
                    <strong>4.</strong> Cremos na atualidade dos dons espirituais, distribuídos pelo Espírito Santo à Igreja conforme Sua soberania e propósito. Os dons são concedidos para edificação do Corpo de Cristo e para o cumprimento da missão da Igreja na terra (1Co 12.1-12).
                  </p>
                  <p>
                    <strong>5.</strong> Cremos que todos os cristãos arrebatados comparecerão diante do Tribunal de Cristo, onde receberão recompensas pelos feitos realizados em favor da causa do Evangelho durante sua vida terrena. Este será um momento de prestação de contas diante do Senhor (2Co 5.10).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-[#0f464e] to-[#174e61] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Não Deixe Sua Família Ser Destruída!
          </h2>
          <p className="text-xl mb-12 max-w-4xl mx-auto">
            O tempo é agora. A guerra espiritual é real. Sua família precisa de você preparado e com autoridade espiritual.
          </p>
          <a 
            href={`https://wa.me/5527992476875?text=${encodeURIComponent(
              "Olá! Vi o site do Instituto FOSP e quero me preparar para proteger minha família! Tenho interesse nos treinamentos para equipar-me com as armas espirituais necessárias para vencer a guerra invisível e restaurar minha casa. Gostaria de saber mais informações sobre como posso começar."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#0f464e] px-12 py-6 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors transform hover:scale-105 shadow-2xl"
          >
            QUERO ME PREPARAR AGORA
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-white text-gray-800 py-16 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <img 
                src="https://i.ibb.co/5WCTs4MT/Nova-logo-site.png" 
                alt="Instituto FOSP" 
                className="h-16 w-auto mb-6"
              />
              <p className="text-gray-600 leading-relaxed">
                Preparando famílias cristãs com armas espirituais eficazes para vencer a guerra invisível.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#3c9a76] mb-6">Contato</h4>
              <div className="space-y-4">
                <a href="mailto:institutofosp@gmail.com" className="flex items-center text-gray-600 hover:text-[#43a879] transition-colors">
                  <Mail className="w-5 h-5 mr-3" />
                  Institutofosp@gmail.com
                </a>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-5 h-5 mr-3" />
                  +55 (27) 99247-6875
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#3c9a76] mb-6">Treinamentos</h4>
              <ul className="space-y-3 text-gray-600">
                <li><a href="#" className="hover:text-[#43a879] transition-colors">Evangelismo com poder</a></li>
                <li><a href="#" className="hover:text-[#43a879] transition-colors">Batalha Espiritual: Família blindada</a></li>
                <li><a href="#" className="hover:text-[#43a879] transition-colors">Código de Resgate: 4 Chaves para Tirar Seus Filhos da rebeldia e frieza</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#3c9a76] mb-6">Instituto FOSP</h4>
              <ul className="space-y-3 text-gray-600">
                <li><a href="#sobre" className="hover:text-[#43a879] transition-colors">Sobre Nós</a></li>
                <li><a href="#missao" className="hover:text-[#43a879] transition-colors">Missão</a></li>
                <li><a href="#publicacoes" className="hover:text-[#43a879] transition-colors">Publicações</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-600 mb-4 md:mb-0">
                © 2025 Instituto FOSP. Todos os direitos reservados.
              </p>
              <p className="text-gray-600 text-center">
                <strong>Expandindo o Reino de Deus sobre a terra</strong>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
