import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Droplets, 
  BookOpen, 
  Home, 
  CheckCircle, 
  XCircle, 
  ChevronRight, 
  Flame, 
  Moon, 
  Activity, 
  Info,
  Coffee,
  Calendar,
  Save
} from 'lucide-react';

// --- Dados do Aplicativo ---

const phases = [
  {
    id: 1,
    title: "Fase 1: Reset Inicial",
    days: "Dias 1-7",
    goal: "Desintoxicação e Eliminação de Gatilhos",
    color: "bg-emerald-100 text-emerald-800",
    icon: <Leaf className="w-5 h-5" />,
    features: [
      "Remover gatilhos de estresse",
      "Shot matinal obrigatório",
      "Rotina de sono noturna",
      "Redução de inchaço"
    ]
  },
  {
    id: 2,
    title: "Fase 2: Detox Profundo",
    days: "Dias 8-14",
    goal: "Acelerar Metabolismo e Queima",
    color: "bg-teal-100 text-teal-800",
    icon: <Flame className="w-5 h-5" />,
    features: [
      "Alimentos termogênicos",
      "Hidratação estratégica",
      "Barriga desincha visivelmente",
      "Aumento de energia"
    ]
  },
  {
    id: 3,
    title: "Fase 3: Consolidação",
    days: "Dias 15-21",
    goal: "Manutenção e Hábitos",
    color: "bg-lime-100 text-lime-800",
    icon: <Activity className="w-5 h-5" />,
    features: [
      "Regra 80/20",
      "Metabolismo acelerado",
      "Corpo adaptado",
      "Resultados permanentes"
    ]
  }
];

const recipes = [
  {
    id: 1,
    name: "Shot de Limão Dourado",
    time: "2 min",
    kcal: "25 kcal",
    phases: [1, 2, 3],
    desc: "A arma secreta para bloquear o pico de cortisol matinal.",
    ingredients: [
      "Suco de 1 limão (recém-espremido)",
      "1 colher de chá de cúrcuma em pó",
      "1 pitada de pimenta-do-reino preta",
      "1 colher de chá de mel cru (opcional)",
      "200ml de água morna"
    ],
    prep: [
      "Esprema o limão fresco em um copo.",
      "Adicione a cúrcuma e a pimenta-do-reino.",
      "Complete com água morna.",
      "Misture bem e tome IMEDIATAMENTE em jejum.",
      "Aguarde 20-30 min antes do café da manhã."
    ],
    benefits: [
      "Vitamina C reduz cortisol em até 23%",
      "Curcumina regula o eixo do estresse",
      "Pimenta aumenta absorção em 2000%"
    ]
  },
  {
    id: 2,
    name: "Shot Verde Anti-inflamatório",
    time: "3 min",
    kcal: "35 kcal",
    phases: [2, 3],
    desc: "Potente diurético natural para desinchar.",
    ingredients: [
      "1/2 pepino pequeno",
      "1/2 maçã verde",
      "Suco de 1/2 limão",
      "1 pedaço de gengibre (1cm)",
      "5 folhas de hortelã fresca",
      "100ml de água gelada"
    ],
    prep: [
      "Bata tudo no liquidificador.",
      "Coe (opcional) e tome imediatamente.",
      "Sempre em jejum."
    ],
    benefits: [
      "Pepino reduz retenção de líquidos",
      "Gengibre acelera metabolismo",
      "Hortelã acalma sistema nervoso"
    ]
  }
];

const foodList = {
  allowed: {
    title: "✅ Permitidos (Reduzem Cortisol)",
    categories: [
      { name: "Proteínas", items: ["Ovos", "Frango orgânico", "Peixes (Salmão, Atum)", "Carne magra (2-3x sem)", "Grão-de-bico/Lentilha"] },
      { name: "Carboidratos Complexos", items: ["Batata-doce", "Mandioca/Aipim", "Inhame", "Arroz Integral/Basmati", "Quinoa", "Aveia s/ glúten"] },
      { name: "Vegetais (À Vontade)", items: ["Folhas verdes escuras", "Brócolis/Couve-flor", "Abobrinha/Berinjela", "Pepino/Tomate", "Cenoura/Beterraba"] },
      { name: "Gorduras Boas", items: ["Abacate", "Azeite extra virgem", "Óleo de coco", "Castanhas/Nozes", "Sementes (Chia/Linhaça)"] },
      { name: "Frutas (Moderação)", items: ["Frutas vermelhas", "Maçã verde", "Limão", "Abacaxi", "Mamão"] }
    ]
  },
  forbidden: {
    title: "🚫 Proibidos (Aumentam Cortisol)",
    categories: [
      { name: "Açúcares", items: ["Açúcar branco/mascavo", "Bolos e Tortas", "Refrigerantes", "Sucos de caixinha"] },
      { name: "Carboidratos Refinados", items: ["Pão branco/Francês", "Arroz branco comum", "Massas tradicionais", "Biscoitos"] },
      { name: "Inflamatórios", items: ["Frituras", "Embutidos (Salsicha/Presunto)", "Fast Food", "Margarina", "Óleos refinados"] },
      { name: "Outros", items: ["Álcool (sabota o sono)", "Café após as 14h", "Excesso de cafeína"] }
    ]
  }
};

// --- Componentes ---

const ProgressBar = ({ current, total }) => {
  const percentage = (current / total) * 100;
  return (
    <div className="w-full bg-gray-200 rounded-full h-4 mb-4 overflow-hidden">
      <div 
        className="bg-gradient-to-r from-emerald-400 to-teal-500 h-4 rounded-full transition-all duration-500"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-5 ${className}`}>
    {children}
  </div>
);

const TabButton = ({ active, label, icon: Icon, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full py-2 transition-colors ${
      active ? 'text-emerald-600' : 'text-slate-400 hover:text-emerald-400'
    }`}
  >
    <Icon size={24} strokeWidth={active ? 2.5 : 2} />
    <span className="text-[10px] font-medium mt-1">{label}</span>
  </button>
);

// --- Telas ---

const HomeView = ({ day, setDay, tasks, toggleTask }) => {
  const currentPhase = day <= 7 ? phases[0] : day <= 14 ? phases[1] : phases[2];
  
  return (
    <div className="space-y-6 pb-24">
      {/* Header Mobile */}
      <div className="bg-emerald-600 text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden transition-all duration-500">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
          <Leaf size={150} />
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-1">Olá! 👋</h1>
            <p className="opacity-90 text-sm mb-4">Seu progresso está salvo.</p>
          </div>
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
            <Save size={18} className="text-white" />
          </div>
        </div>
        
        <div className="flex justify-between items-end mb-2">
          <span className="text-3xl font-bold">{day}<span className="text-lg opacity-70">/21 dias</span></span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
            {currentPhase.title}
          </span>
        </div>
        <ProgressBar current={day} total={21} />
      </div>

      <div className="px-5">
        {/* Day Controls */}
        <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-xl shadow-sm">
           <button 
             onClick={() => setDay(Math.max(1, day - 1))}
             className="p-2 text-slate-400 hover:text-emerald-600 disabled:opacity-30 transition-colors"
             disabled={day === 1}
           >
             ← Dia Anterior
           </button>
           <span className="font-bold text-slate-700">Dia {day}</span>
           <button 
             onClick={() => setDay(Math.min(21, day + 1))}
             className="p-2 text-emerald-600 hover:text-emerald-800 disabled:opacity-30 transition-colors"
             disabled={day === 21}
           >
             Próximo Dia →
           </button>
        </div>

        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <CheckCircle className="text-emerald-500" size={20} /> Checklist Diário
        </h2>

        <div className="space-y-3">
          {Object.entries(tasks).map(([key, value]) => (
            <div 
              key={key}
              onClick={() => toggleTask(key)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between shadow-sm ${
                value 
                  ? 'bg-emerald-50 border-emerald-200' 
                  : 'bg-white border-slate-100 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  value ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'
                }`}>
                  {value && <CheckCircle size={16} className="text-white" />}
                </div>
                <span className={`font-medium ${value ? 'text-emerald-800 line-through opacity-70' : 'text-slate-700'}`}>
                  {key === 'shot' ? 'Tomar Shot Matinal' : 
                   key === 'water' ? 'Beber 2L de Água' : 
                   key === 'diet' ? 'Seguir Dieta 100%' : 
                   'Dormir 7h+ (Higiene do Sono)'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-orange-50 p-4 rounded-xl border border-orange-100">
          <h3 className="text-orange-800 font-bold mb-2 flex items-center gap-2">
            <Info size={18}/> Dica do Dia
          </h3>
          <p className="text-sm text-orange-700 leading-relaxed">
            Se sentir muita ansiedade hoje, evite café totalmente. O cortisol já está alto, a cafeína só vai colocar "lenha na fogueira".
          </p>
        </div>
      </div>
    </div>
  );
};

const LearnView = () => (
  <div className="pb-24 px-5 pt-8">
    <h1 className="text-2xl font-bold text-slate-800 mb-6">O Método</h1>
    
    <Card className="mb-6 border-l-4 border-l-red-400">
      <h3 className="font-bold text-red-500 mb-2 flex items-center gap-2">
        <Activity size={20}/> O Vilão: Cortisol
      </h3>
      <p className="text-sm text-slate-600 mb-3">
        Conhecido como "hormônio do estresse". Quando alto, ele <strong>freia seu metabolismo</strong> e faz seu corpo estocar gordura na barriga.
      </p>
      <div className="bg-red-50 p-3 rounded-lg">
        <p className="text-xs font-bold text-red-700 mb-1">SINTOMAS DE CORTISOL ALTO:</p>
        <ul className="text-xs text-red-600 space-y-1 list-disc list-inside">
          <li>Inchaço constante</li>
          <li>Compulsão por doces</li>
          <li>Acorda cansada</li>
          <li>Gordura abdominal resistente</li>
        </ul>
      </div>
    </Card>

    <h2 className="text-lg font-bold text-slate-800 mb-4">As 3 Fases</h2>
    <div className="space-y-4">
      {phases.map((phase) => (
        <Card key={phase.id} className="relative overflow-hidden hover:shadow-md transition-shadow">
          <div className={`absolute top-0 left-0 w-1 h-full ${phase.color.split(' ')[0].replace('bg-', 'bg-')}`}></div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${phase.color}`}>
                {phase.days}
              </span>
              <h3 className="font-bold text-slate-800 mt-2 text-lg">{phase.title}</h3>
            </div>
            <div className={`p-2 rounded-full ${phase.color.split(' ')[0]} bg-opacity-50`}>
              {phase.icon}
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-3 italic">{phase.goal}</p>
          <ul className="space-y-1">
            {phase.features.map((feat, idx) => (
              <li key={idx} className="text-xs text-slate-500 flex items-center gap-2">
                <div className="w-1 h-1 bg-slate-400 rounded-full"></div> {feat}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  </div>
);

const FoodView = () => {
  const [activeTab, setActiveTab] = useState('allowed');

  return (
    <div className="pb-24 pt-6 flex flex-col h-screen">
      <div className="px-5 mb-4">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Guia Alimentar</h1>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('allowed')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === 'allowed' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Permitidos
          </button>
          <button 
            onClick={() => setActiveTab('forbidden')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === 'forbidden' ? 'bg-white text-red-500 shadow-sm' : 'text-slate-500'
            }`}
          >
            Proibidos
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-24">
        {activeTab === 'allowed' ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 mb-4">
              <p className="text-emerald-800 text-sm">
                Estes alimentos <strong>reduzem o cortisol</strong> e desinflamam. Coma à vontade os vegetais!
              </p>
            </div>
            {foodList.allowed.categories.map((cat, idx) => (
              <div key={idx} className="mb-4">
                <h3 className="font-bold text-emerald-700 mb-2">{cat.name}</h3>
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 divide-y divide-slate-50">
                  {cat.items.map((item, i) => (
                    <div key={i} className="p-3 text-sm text-slate-600 flex items-center gap-2">
                      <CheckCircle size={14} className="text-emerald-400" /> {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="bg-red-50 p-4 rounded-xl border border-red-100 mb-4">
              <p className="text-red-800 text-sm">
                Estes alimentos são <strong>gatilhos de estresse</strong> para seu corpo. Evite-os por 21 dias.
              </p>
            </div>
            {foodList.forbidden.categories.map((cat, idx) => (
              <div key={idx} className="mb-4">
                <h3 className="font-bold text-red-600 mb-2">{cat.name}</h3>
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 divide-y divide-slate-50">
                  {cat.items.map((item, i) => (
                    <div key={i} className="p-3 text-sm text-slate-600 flex items-center gap-2">
                      <XCircle size={14} className="text-red-400" /> {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const RecipesView = () => (
  <div className="pb-24 px-5 pt-8">
    <h1 className="text-2xl font-bold text-slate-800 mb-6">Shots Matinais</h1>
    <p className="text-slate-500 text-sm mb-6">
      O segredo do método. Tome sempre em jejum para sinalizar ao corpo que ele está seguro.
    </p>

    <div className="space-y-6">
      {recipes.map((recipe) => (
        <Card key={recipe.id} className="overflow-hidden border-0 shadow-md">
          <div className={`p-4 ${recipe.id === 1 ? 'bg-yellow-50' : 'bg-green-50'}`}>
            <div className="flex justify-between items-start mb-2">
              <h2 className={`text-xl font-bold ${recipe.id === 1 ? 'text-yellow-700' : 'text-green-700'}`}>
                {recipe.name}
              </h2>
              <span className="text-xs font-bold bg-white px-2 py-1 rounded-lg shadow-sm text-slate-600">
                {recipe.kcal}
              </span>
            </div>
            <p className="text-sm opacity-80 mb-3">{recipe.desc}</p>
            <div className="flex gap-2 mb-2">
               {recipe.phases.map(p => (
                 <span key={p} className="text-[10px] font-bold uppercase tracking-wider bg-white/60 px-2 py-0.5 rounded">
                   Fase {p}
                 </span>
               ))}
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2">
              <Droplets size={16}/> Ingredientes
            </h3>
            <ul className="text-sm text-slate-600 space-y-1 mb-4">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 bg-slate-300 rounded-full"></span>
                  {ing}
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2">
              <Activity size={16}/> Como Preparar
            </h3>
            <ol className="text-sm text-slate-600 space-y-2 list-decimal list-inside marker:text-emerald-500 marker:font-bold">
              {recipe.prep.map((step, i) => (
                <li key={i} className="pl-1">{step}</li>
              ))}
            </ol>
            
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-2">Por que funciona:</p>
              <div className="flex flex-wrap gap-2">
                {recipe.benefits.map((benefit, i) => (
                  <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">
                    ✨ {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// --- App Principal ---

export default function App() {
  const [view, setView] = useState('home');
  
  // -- ESTADO COM PERSISTÊNCIA --
  
  // 1. Carregar dia salvo ou começar do 1
  const [day, setDay] = useState(() => {
    try {
      const saved = localStorage.getItem('detox_day');
      return saved ? parseInt(saved, 10) : 1;
    } catch (e) {
      return 1;
    }
  });

  // 2. Carregar histórico de tarefas ou iniciar vazio
  // Formato: { '1': { shot: true, water: false... }, '2': { ... } }
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('detox_history');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // 3. Obter tarefas do dia atual (se não existir, cria padrão)
  const defaultTasks = {
    shot: false,
    diet: false,
    water: false,
    sleep: false
  };
  
  const currentTasks = history[day] || defaultTasks;

  // 4. Salvar automaticamente sempre que mudar 'day' ou 'history'
  useEffect(() => {
    localStorage.setItem('detox_day', day.toString());
    localStorage.setItem('detox_history', JSON.stringify(history));
  }, [day, history]);

  const toggleTask = (taskKey) => {
    setHistory(prevHistory => {
      const dayTasks = prevHistory[day] || defaultTasks;
      return {
        ...prevHistory,
        [day]: {
          ...dayTasks,
          [taskKey]: !dayTasks[taskKey]
        }
      };
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 mx-auto max-w-md shadow-2xl overflow-hidden relative">
      
      {/* Content Area */}
      <div className="h-full">
        {view === 'home' && (
          <HomeView 
            day={day} 
            setDay={setDay} 
            tasks={currentTasks} 
            toggleTask={toggleTask} 
          />
        )}
        {view === 'learn' && <LearnView />}
        {view === 'food' && <FoodView />}
        {view === 'recipes' && <RecipesView />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 py-2 px-6 flex justify-between items-center z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <TabButton 
          active={view === 'home'} 
          onClick={() => setView('home')} 
          label="Hoje" 
          icon={Calendar} 
        />
        <TabButton 
          active={view === 'learn'} 
          onClick={() => setView('learn')} 
          label="Método" 
          icon={BookOpen} 
        />
        <TabButton 
          active={view === 'recipes'} 
          onClick={() => setView('recipes')} 
          label="Shots" 
          icon={Droplets} 
        />
        <TabButton 
          active={view === 'food'} 
          onClick={() => setView('food')} 
          label="Alimentos" 
          icon={Leaf} 
        />
      </nav>
    </div>
  );
}