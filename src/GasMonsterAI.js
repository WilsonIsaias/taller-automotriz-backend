import React, { useState, useEffect, useRef } from 'react';

const GasMonsterAI = ({ onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [ultimoTema, setUltimoTema] = useState(null);
  const messagesEndRef = useRef(null);
  
  // Solo necesitamos NewsAPI
  const NEWS_API_KEY = process.env.REACT_APP_NEWS_API_KEY || 'ad6312cb55354f9380a1bc0ab3cc1171';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const welcomeMessage = {
      role: 'assistant',
      content: `¡Bienvenido a Gas Monster! 🏁

Soy tu asistente experto en el mundo del motor. Puedo ayudarte con:

🏎️ **Fórmula 1** - Noticias y datos
🏜️ **Dakar Rally** - Aventura extrema
🏁 **NASCAR** - Carreras americanas
🏍️ **MotoGP** - Velocidad sobre dos ruedas
🏆 **24 Horas de Le Mans** - Resistencia legendaria
🚗 **Rally** - Carreras en tierra
⚡ **Autos deportivos** - Superdeportivos
🚙 **Monster Jam** - Camiones monstruo
⚙️ **Tecnología automotriz**
🎖️ **Autos clásicos vs modernos**

📰 Simplemente dime "noticias de F1" o pregunta sobre cualquier tema del motor!`
    };
    
    setMessages([welcomeMessage]);
  }, []);

  const buscarNoticias = async (tema) => {
    try {
      // Mejorar términos de búsqueda según el tema
      let terminoBusqueda = tema;
      let palabrasClave = [];
      
      const temaLower = tema.toLowerCase();
      
      if (temaLower.includes('formula 1') || temaLower.includes('f1')) {
        terminoBusqueda = '(formula 1 OR F1) AND (racing OR GP OR Grand Prix OR Ferrari OR Mercedes OR Red Bull)';
        palabrasClave = ['f1', 'formula', 'grand prix', 'gp', 'ferrari', 'mercedes', 'red bull', 'racing', 'verstappen', 'hamilton'];
      } else if (temaLower.includes('nascar')) {
        terminoBusqueda = 'NASCAR AND (racing OR Cup Series OR Daytona OR driver)';
        palabrasClave = ['nascar', 'cup series', 'racing', 'daytona', 'driver'];
      } else if (temaLower.includes('motogp') || temaLower.includes('moto gp')) {
        terminoBusqueda = '(MotoGP OR "Moto GP") AND (racing OR rider OR motorcycle)';
        palabrasClave = ['motogp', 'motorcycle', 'racing', 'rider', 'marquez', 'rossi'];
      } else if (temaLower.includes('dakar')) {
        terminoBusqueda = 'Dakar AND (rally OR racing OR raid)';
        palabrasClave = ['dakar', 'rally', 'raid', 'desert'];
      } else if (temaLower.includes('le mans')) {
        terminoBusqueda = '"Le Mans" AND (24 hours OR racing OR endurance)';
        palabrasClave = ['le mans', '24 hours', 'endurance', 'racing'];
      } else if (temaLower.includes('rally')) {
        terminoBusqueda = '(rally OR WRC) AND (racing OR championship)';
        palabrasClave = ['rally', 'wrc', 'racing', 'championship'];
      } else if (temaLower.includes('supercar') || temaLower.includes('deportivo')) {
        terminoBusqueda = '(supercar OR hypercar OR Ferrari OR Lamborghini OR Porsche) AND (new OR launch OR performance)';
        palabrasClave = ['supercar', 'ferrari', 'lamborghini', 'porsche', 'hypercar'];
      }
      
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(terminoBusqueda)}&language=es&sortBy=publishedAt&pageSize=10&apiKey=${NEWS_API_KEY}`
      );
      const data = await response.json();
      
      if (data.status === 'ok' && data.articles && data.articles.length > 0) {
        // Filtrar artículos para mayor relevancia
        let articulosFiltrados = data.articles;
        
        if (palabrasClave.length > 0) {
          articulosFiltrados = data.articles.filter(article => {
            const textoCompleto = `${article.title} ${article.description || ''}`.toLowerCase();
            // El artículo debe contener al menos 2 palabras clave
            const coincidencias = palabrasClave.filter(palabra => textoCompleto.includes(palabra));
            return coincidencias.length >= 1;
          });
        }
        
        // Eliminar duplicados por título similar
        const titulosVistos = new Set();
        articulosFiltrados = articulosFiltrados.filter(article => {
          const tituloSimple = article.title.toLowerCase().substring(0, 50);
          if (titulosVistos.has(tituloSimple)) {
            return false;
          }
          titulosVistos.add(tituloSimple);
          return true;
        });
        
        // Limitar a 5 resultados
        return articulosFiltrados.slice(0, 5);
      }
      return null;
    } catch (error) {
      console.error('Error buscando noticias:', error);
      return null;
    }
  };

  const respuestasAutomaticas = {
    'formula 1': {
      texto: '🏎️ **Fórmula 1** es el pináculo del automovilismo mundial. Con autos que alcanzan más de 350 km/h, la F1 combina tecnología de punta, estrategia y pilotos excepcionales. Los circuitos más emblemáticos incluyen Mónaco, Monza y Spa-Francorchamps.\n\n¿Quieres ver las últimas noticias de F1?',
      tema: 'Formula 1'
    },
    'f1': {
      texto: '🏎️ **Fórmula 1** es el campeonato más prestigioso del automovilismo. Equipos como Red Bull Racing, Mercedes y Ferrari compiten cada temporada por el campeonato de constructores y pilotos.\n\n¿Te gustaría ver noticias recientes?',
      tema: 'Formula 1'
    },
    'nascar': {
      texto: '🏁 **NASCAR** (National Association for Stock Car Auto Racing) es la categoría de automovilismo más popular en Estados Unidos. Las carreras ovales a alta velocidad y el contacto entre autos hacen de NASCAR un espectáculo único.\n\n¿Quieres ver noticias actuales de NASCAR?',
      tema: 'NASCAR'
    },
    'motogp': {
      texto: '🏍️ **MotoGP** es el campeonato mundial de motociclismo de velocidad. Con motos que superan los 350 km/h, pilotos como Marc Márquez y Valentino Rossi se han convertido en leyendas.\n\n¿Te gustaría ver las últimas noticias de MotoGP?',
      tema: 'MotoGP'
    },
    'dakar': {
      texto: '🏜️ **El Rally Dakar** es la competencia de rally raid más dura del planeta. Cruzando desiertos y terrenos extremos, el Dakar pone a prueba la resistencia de pilotos y máquinas.\n\n¿Quieres saber qué está pasando en el Dakar?',
      tema: 'Dakar Rally'
    },
    'le mans': {
      texto: '🏆 **Las 24 Horas de Le Mans** es la carrera de resistencia más legendaria. Durante un día completo, los equipos compiten sin parar en el circuito de La Sarthe en Francia.\n\n¿Te interesa ver noticias sobre Le Mans?',
      tema: 'Le Mans 24 hours'
    },
    'rally': {
      texto: '🚗 **El Rally** combina velocidad y habilidad en caminos de tierra, nieve y asfalto. El WRC (World Rally Championship) es el campeonato más importante.\n\n¿Quieres ver noticias de rally?',
      tema: 'WRC Rally'
    },
    'turbo': {
      texto: '⚙️ **Turbocompresor vs Supercargador:**\n\n🔴 **Turbo:** Usa gases de escape para comprimir aire. Más eficiente pero tiene "turbo lag".\n\n🔵 **Supercargador:** Conectado mecánicamente al motor. Respuesta instantánea pero consume más potencia.\n\nAmbos aumentan la potencia del motor forzando más aire hacia la combustión.',
      tema: null
    },
    'supercargador': {
      texto: '⚙️ **Supercargador:** Es un compresor mecánico conectado directamente al cigüeñal del motor. Proporciona potencia instantánea sin lag, pero consume parte de la potencia del motor para funcionar.\n\nPerfecto para: Autos de drag racing y muscle cars.',
      tema: null
    },
    'deportivos': {
      texto: '⚡ **Top 5 Autos Deportivos Icónicos:**\n\n1. **Porsche 911** - El deportivo alemán por excelencia\n2. **Chevrolet Corvette** - El muscle car americano\n3. **Ferrari 488** - Pasión italiana\n4. **McLaren 720S** - Tecnología británica\n5. **Lamborghini Huracán** - Agresividad pura\n\n¿Quieres noticias sobre alguno de estos?',
      tema: 'supercars'
    },
    'monster jam': {
      texto: '🚙 **Monster Jam** es el espectáculo de camiones monstruo más famoso del mundo. Con nombres como Grave Digger y Maximum Destruction, estos vehículos de 5 toneladas realizan saltos impresionantes y crushean autos.\n\n¿Quieres ver noticias de Monster Jam?',
      tema: 'Monster Jam'
    },
    'clasicos': {
      texto: '🎖️ **Autos Clásicos vs Modernos:**\n\n**Clásicos:**\n✅ Diseño atemporal\n✅ Mecánica simple\n✅ Valor coleccionable\n❌ Menos seguridad\n\n**Modernos:**\n✅ Tecnología avanzada\n✅ Mayor seguridad\n✅ Mejor eficiencia\n❌ Más electrónica\n\nAmbos tienen su encanto único!',
      tema: null
    }
  };

  const detectarIntencion = (texto) => {
    const textoLower = texto.toLowerCase().trim();
    
    // Saludos
    const saludos = ['hola', 'hey', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'que tal', 'qué tal', 'alo', 'saludos', 'hi', 'hello'];
    if (saludos.some(s => textoLower === s || textoLower.startsWith(s + ' ') || textoLower === s + '!')) {
      return { tipo: 'saludo' };
    }
    
    // Afirmaciones (sí)
    const afirmaciones = ['si', 'sí', 'yes', 'dale', 'ok', 'okay', 'claro', 'por supuesto', 'exacto', 'quiero', 'dame', 'muestra', 'mostrame', 'muéstrame', 'busca', 'buscame', 'búscame'];
    if (afirmaciones.some(a => textoLower === a || textoLower.startsWith(a + ' ') || textoLower.includes(' ' + a))) {
      return { tipo: 'afirmacion' };
    }
    
    // Negaciones (no)
    const negaciones = ['no', 'nope', 'nah', 'mejor no', 'otro', 'otra cosa', 'cambiar', 'no gracias', 'no quiero'];
    if (negaciones.some(n => textoLower === n || textoLower.startsWith(n + ' '))) {
      return { tipo: 'negacion' };
    }
    
    // Agradecer
    const agradecimientos = ['gracias', 'thank', 'grax', 'graciass', 'thanks'];
    if (agradecimientos.some(g => textoLower.includes(g))) {
      return { tipo: 'agradecimiento' };
    }
    
    // Despedidas
    const despedidas = ['adios', 'adiós', 'chao', 'bye', 'hasta luego', 'nos vemos', 'me voy'];
    if (despedidas.some(d => textoLower.includes(d))) {
      return { tipo: 'despedida' };
    }
    
    // Noticias
    const palabrasNoticias = ['noticia', 'últimas', 'actual', 'hoy', 'reciente', 'news', 'nuevo', 'última'];
    if (palabrasNoticias.some(p => textoLower.includes(p))) {
      return { tipo: 'noticias' };
    }
    
    return { tipo: 'consulta' };
  };

  const encontrarRespuesta = (texto, intencion) => {
    const textoLower = texto.toLowerCase();
    
    // Manejar intenciones específicas
    if (intencion.tipo === 'saludo') {
      const saludosRespuesta = [
        '¡Hola! 👋 Soy Gas Monster, tu experto en el mundo del motor. ¿Sobre qué quieres hablar? Puedo darte información sobre F1, NASCAR, MotoGP, Rally... o buscarte noticias actuales 📰',
        '¡Hey! 🏁 ¿Qué tal? Estoy aquí para hablar de autos, motos y carreras. ¿Qué te interesa saber?',
        '¡Hola! 🚗 Bienvenido a Gas Monster. ¿Quieres información sobre alguna categoría del motor o prefieres ver noticias actuales?'
      ];
      return { respuesta: saludosRespuesta[Math.floor(Math.random() * saludosRespuesta.length)], tema: null };
    }
    
    if (intencion.tipo === 'afirmacion') {
      if (ultimoTema) {
        return { respuesta: `¡Perfecto! 🎯 Te busco las noticias más recientes sobre ${ultimoTema}...`, tema: ultimoTema, buscarNoticias: true };
      }
      return { respuesta: '¡Genial! 👍 ¿Sobre qué tema quieres que busque noticias?\n\nPuedo buscar sobre:\n🏎️ Fórmula 1\n🏁 NASCAR\n🏍️ MotoGP\n🏜️ Dakar\n🏆 Le Mans\n🚗 Rally', tema: null };
    }
    
    if (intencion.tipo === 'negacion') {
      setUltimoTema(null);
      return { respuesta: '¡Sin problema! 😊 ¿Sobre qué otro tema del mundo motor te gustaría hablar?\n\nPuedo ayudarte con:\n🏎️ Fórmula 1\n🏁 NASCAR\n🏍️ MotoGP\n🏜️ Dakar Rally\n⚙️ Tecnología automotriz\n📰 Noticias actuales', tema: null };
    }
    
    if (intencion.tipo === 'agradecimiento') {
      return { respuesta: '¡De nada! 😊 Estoy aquí para ayudarte. ¿Necesitas algo más sobre el mundo del motor?', tema: null };
    }
    
    if (intencion.tipo === 'despedida') {
      return { respuesta: '¡Hasta pronto! 👋🏁 Vuelve cuando quieras hablar de autos, motos y carreras. ¡Nos vemos!', tema: null };
    }
    
    // Buscar coincidencias en respuestas automáticas
    for (const [key, data] of Object.entries(respuestasAutomaticas)) {
      if (textoLower.includes(key)) {
        return { respuesta: data.texto, tema: data.tema };
      }
    }
    
    // Respuesta por defecto
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setLoading(true);

    try {
      const intencion = detectarIntencion(userInput);
      
      // Si es una afirmación y hay un tema pendiente, buscar noticias
      if (intencion.tipo === 'afirmacion' && ultimoTema) {
        const noticiasEncontradas = await buscarNoticias(ultimoTema);
        
        if (noticiasEncontradas && noticiasEncontradas.length > 0) {
          const respuestaTexto = `📰 ¡Aquí están las noticias más recientes sobre ${ultimoTema}!`;
          
          const assistantMessage = {
            role: 'assistant',
            content: respuestaTexto
          };
          setMessages(prev => [...prev, assistantMessage]);

          const noticiasMessage = {
            role: 'system',
            content: 'noticias',
            data: noticiasEncontradas
          };
          setMessages(prev => [...prev, noticiasMessage]);
          setUltimoTema(null);
        } else {
          const assistantMessage = {
            role: 'assistant',
            content: `No encontré noticias recientes sobre "${ultimoTema}". ¿Quieres buscar sobre otro tema?`
          };
          setMessages(prev => [...prev, assistantMessage]);
          setUltimoTema(null);
        }
        setLoading(false);
        return;
      }
      
      // Detectar si quiere noticias directamente
      if (intencion.tipo === 'noticias' || userInput.toLowerCase().includes('noticia')) {
        const noticiasEncontradas = await buscarNoticias(userInput);
        
        if (noticiasEncontradas && noticiasEncontradas.length > 0) {
          const respuestaTexto = `📰 ¡Encontré ${noticiasEncontradas.length} noticias para ti!`;
          
          const assistantMessage = {
            role: 'assistant',
            content: respuestaTexto
          };
          setMessages(prev => [...prev, assistantMessage]);

          const noticiasMessage = {
            role: 'system',
            content: 'noticias',
            data: noticiasEncontradas
          };
          setMessages(prev => [...prev, noticiasMessage]);
        } else {
          const assistantMessage = {
            role: 'assistant',
            content: `No encontré noticias sobre "${userInput}". \n\n💡 **Tip:** Intenta buscar:\n- Noticias de Formula 1\n- Últimas de NASCAR\n- Noticias de MotoGP\n- Actualidad del Rally`
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
        setLoading(false);
        return;
      }
      
      // Buscar respuesta automática
      const resultado = encontrarRespuesta(userInput, intencion);
      
      if (resultado) {
        if (resultado.buscarNoticias) {
          // Buscar noticias inmediatamente
          const noticiasEncontradas = await buscarNoticias(resultado.tema);
          
          if (noticiasEncontradas && noticiasEncontradas.length > 0) {
            const assistantMessage = {
              role: 'assistant',
              content: resultado.respuesta
            };
            setMessages(prev => [...prev, assistantMessage]);

            const noticiasMessage = {
              role: 'system',
              content: 'noticias',
              data: noticiasEncontradas
            };
            setMessages(prev => [...prev, noticiasMessage]);
            setUltimoTema(null);
          } else {
            const assistantMessage = {
              role: 'assistant',
              content: `No encontré noticias recientes. ¿Quieres buscar sobre otro tema?`
            };
            setMessages(prev => [...prev, assistantMessage]);
          }
        } else {
          const assistantMessage = {
            role: 'assistant',
            content: resultado.respuesta
          };
          setMessages(prev => [...prev, assistantMessage]);
          
          // Guardar el tema para posibles búsquedas de noticias
          if (resultado.tema) {
            setUltimoTema(resultado.tema);
          }
        }
      } else {
        // Respuesta genérica si no encuentra coincidencia
        const assistantMessage = {
          role: 'assistant',
          content: `Interesante pregunta sobre "${userInput}" 🤔\n\nTe puedo ayudar con:\n\n🏎️ Información sobre categorías del motor\n📰 Noticias actuales (solo di "noticias de [tema]")\n⚙️ Tecnología automotriz\n🏆 Historia y datos curiosos\n\n¿Qué te gustaría saber?`
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        role: 'assistant',
        content: '❌ Lo siento, hubo un error al procesar tu mensaje. Por favor intenta de nuevo.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedTopics = [
    { emoji: '🏎️', text: 'Noticias de Fórmula 1' },
    { emoji: '🏁', text: 'Cuéntame sobre NASCAR' },
    { emoji: '🏍️', text: 'Últimas de MotoGP' },
    { emoji: '⚙️', text: 'Turbo vs Supercargador' },
    { emoji: '⚡', text: 'Top 5 autos deportivos' },
    { emoji: '🏜️', text: 'Noticias del Dakar' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 100%)',
      zIndex: 10000,
      display: 'flex',
      flexDirection: 'column',
      animation: 'slideIn 0.4s ease'
    }}>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes stripes {
          from { transform: translateX(0); }
          to { transform: translateX(40px); }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 40px rgba(255, 255, 255, 0.5);
          }
        }
        
        @keyframes messageIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-10px); }
        }
        
        .gas-monster-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .gas-monster-scrollbar::-webkit-scrollbar-track {
          background: #1a1a1a;
        }
        
        .gas-monster-scrollbar::-webkit-scrollbar-thumb {
          background: #E50914;
          border-radius: 4px;
        }

        .news-card {
          background: #2a2a2a;
          border: 1px solid #333;
          border-radius: 12px;
          padding: 16px;
          margin: 8px 0;
          transition: all 0.3s;
        }

        .news-card:hover {
          border-color: #E50914;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(229, 9, 20, 0.3);
        }

        .news-image {
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .news-title {
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .news-description {
          font-size: 13px;
          color: #999;
          margin-bottom: 12px;
          line-height: 1.5;
        }

        .news-source {
          font-size: 12px;
          color: #666;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .news-link {
          color: #E50914;
          font-size: 13px;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .news-link:hover {
          text-decoration: underline;
        }
      `}</style>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #E50914 0%, #8B0000 100%)',
        padding: '20px 32px',
        boxShadow: '0 4px 20px rgba(229, 9, 20, 0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255, 255, 255, 0.05) 10px, rgba(255, 255, 255, 0.05) 20px)',
          animation: 'stripes 20s linear infinite'
        }}></div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              backdropFilter: 'blur(10px)',
              animation: 'pulse 2s ease-in-out infinite'
            }}>🏁</div>
            <div>
              <h1 style={{
                fontSize: '32px',
                fontWeight: 900,
                letterSpacing: '3px',
                textShadow: '2px 2px 8px rgba(0, 0, 0, 0.5)',
                margin: 0,
                color: '#fff'
              }}>GAS MONSTER</h1>
              <p style={{
                fontSize: '14px',
                opacity: 0.9,
                margin: '4px 0 0 0',
                fontStyle: 'italic',
                color: '#fff'
              }}>Tu Revista del Mundo Motor 📰</p>
            </div>
          </div>
          <button onClick={onClose} style={{
            width: '44px',
            height: '44px',
            background: 'rgba(255, 255, 255, 0.15)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '50%',
            color: '#fff',
            fontSize: '24px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            backdropFilter: 'blur(10px)'
          }}>✕</button>
        </div>
      </div>

      {/* Chat Container */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Messages Area */}
        <div className="gas-monster-scrollbar" style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {messages.map((msg, idx) => {
            if (msg.content === 'noticias' && msg.data) {
              return (
                <div key={idx} style={{ animation: 'messageIn 0.3s ease' }}>
                  {msg.data.map((noticia, nIdx) => (
                    <div key={nIdx} className="news-card">
                      {noticia.urlToImage && (
                        <img src={noticia.urlToImage} alt={noticia.title} className="news-image" />
                      )}
                      <div className="news-title">{noticia.title}</div>
                      {noticia.description && (
                        <div className="news-description">{noticia.description}</div>
                      )}
                      <div className="news-source">
                        <span>📍</span>
                        <span>{noticia.source.name}</span>
                        <span>•</span>
                        <span>{new Date(noticia.publishedAt).toLocaleDateString('es-ES')}</span>
                      </div>
                      <a href={noticia.url} target="_blank" rel="noopener noreferrer" className="news-link">
                        Leer artículo completo →
                      </a>
                    </div>
                  ))}
                </div>
              );
            }

            return (
              <div key={idx} style={{
                display: 'flex',
                gap: '12px',
                animation: 'messageIn 0.3s ease',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: msg.role === 'user' 
                    ? 'linear-gradient(135deg, #333 0%, #1a1a1a 100%)'
                    : 'linear-gradient(135deg, #E50914 0%, #8B0000 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0
                }}>
                  {msg.role === 'user' ? '👤' : '🏁'}
                </div>
                <div style={{ maxWidth: '70%' }}>
                  <div style={{
                    background: msg.role === 'user' 
                      ? 'linear-gradient(135deg, #E50914 0%, #b20710 100%)'
                      : '#2a2a2a',
                    padding: '16px 20px',
                    borderRadius: '16px',
                    color: '#fff',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word'
                  }}>
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}
          
          {loading && (
            <div style={{ display: 'flex', gap: '12px', animation: 'messageIn 0.3s ease' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #E50914 0%, #8B0000 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>🏁</div>
              <div style={{
                display: 'flex',
                gap: '6px',
                padding: '16px 20px',
                background: '#2a2a2a',
                borderRadius: '16px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  background: '#E50914',
                  borderRadius: '50%',
                  animation: 'typing 1.4s infinite'
                }}></span>
                <span style={{
                  width: '8px',
                  height: '8px',
                  background: '#E50914',
                  borderRadius: '50%',
                  animation: 'typing 1.4s infinite 0.2s'
                }}></span>
                <span style={{
                  width: '8px',
                  height: '8px',
                  background: '#E50914',
                  borderRadius: '50%',
                  animation: 'typing 1.4s infinite 0.4s'
                }}></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Topics */}
        <div style={{
          padding: '16px 24px',
          background: 'rgba(229, 9, 20, 0.05)',
          borderTop: '1px solid rgba(229, 9, 20, 0.2)'
        }}>
          <p style={{ fontSize: '13px', color: '#999', marginBottom: '12px', fontWeight: 600 }}>
            💡 Temas sugeridos:
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '8px'
          }}>
            {suggestedTopics.map((topic, idx) => (
              <button
                key={idx}
                onClick={() => setInput(topic.text)}
                style={{
                  background: 'rgba(229, 9, 20, 0.1)',
                  border: '1px solid rgba(229, 9, 20, 0.3)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  color: '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px'
                }}
              >
                <span style={{ fontSize: '18px' }}>{topic.emoji}</span>
                <span>{topic.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} style={{
          padding: '24px',
          background: '#1a1a1a',
          borderTop: '1px solid #333'
        }}>
          <div style={{ display: 'flex', gap: '12px', maxWidth: '1200px', margin: '0 auto' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe aquí... (ej: 'Hola', 'Noticias de F1', 'Sí quiero')..."
              disabled={loading}
              style={{
                flex: 1,
                background: '#2a2a2a',
                border: '2px solid #333',
                borderRadius: '12px',
                padding: '16px 20px',
                color: '#fff',
                fontSize: '15px',
                transition: 'all 0.3s'
              }}
            />
            <button 
              type="submit"
              disabled={loading || !input.trim()}
              style={{
                width: '56px',
                height: '56px',
                background: 'linear-gradient(135deg, #E50914 0%, #b20710 100%)',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '24px',
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                opacity: loading || !input.trim() ? 0.5 : 1
              }}
            >
              {loading ? '⏳' : '🚀'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GasMonsterAI;