import { MemeTemplate } from '../types';
import { Language } from '../i18n';

export interface MultilingualMemeTemplate extends MemeTemplate {
  i18n: Record<
    Language,
    {
      name: string;
      defaultTopText: string;
      defaultBottomText: string;
    }
  >;
}

export const MEME_TEMPLATES_RAW: MultilingualMemeTemplate[] = [
  {
    id: 'distracted-bf',
    name: 'Distracted Boyfriend',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
    category: 'Classic',
    defaultTopText: 'NEW SHINY TECH STACK',
    defaultBottomText: 'MY EXISTING PRODUCTION CODE',
    tags: ['distracted', 'boyfriend', 'jealous', 'temptation', 'choice'],
    i18n: {
      es: {
        name: 'Novio Distraído',
        defaultTopText: 'NUEVO TECH STACK DE MODA',
        defaultBottomText: 'MI CÓDIGO EN PRODUCCIÓN',
      },
      en: {
        name: 'Distracted Boyfriend',
        defaultTopText: 'NEW SHINY TECH STACK',
        defaultBottomText: 'MY EXISTING PRODUCTION CODE',
      },
      ja: {
        name: '目移りする彼氏',
        defaultTopText: '最新のキラキラ技術スタック',
        defaultBottomText: '本番環境で動く既存コード',
      },
    },
  },
  {
    id: 'drake-hotline',
    name: 'Drake Approves / Disapproves',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    category: 'Classic',
    defaultTopText: 'FIXING BUGS PROPERLY',
    defaultBottomText: 'RESTARTING THE SERVER',
    tags: ['drake', 'reject', 'approve', 'hotline', 'choice'],
    i18n: {
      es: {
        name: 'Drake Aprueba / Rechaza',
        defaultTopText: 'CORREGIR BUGS COMO ES DEBIDO',
        defaultBottomText: 'REINICIAR EL SERVIDOR',
      },
      en: {
        name: 'Drake Approves / Disapproves',
        defaultTopText: 'FIXING BUGS PROPERLY',
        defaultBottomText: 'RESTARTING THE SERVER',
      },
      ja: {
        name: 'ドレイクの選択',
        defaultTopText: 'バグを根本から修正する',
        defaultBottomText: 'とりあえずサーバー再起動',
      },
    },
  },
  {
    id: 'stressed-cat',
    name: 'Stressed Office Cat',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
    category: 'Animals',
    defaultTopText: 'WHEN THE CODE WORKS',
    defaultBottomText: 'BUT YOU DONT KNOW WHY',
    tags: ['cat', 'confused', 'office', 'stressed', 'animal'],
    i18n: {
      es: {
        name: 'Gato Estresado de Oficina',
        defaultTopText: 'CUANDO EL CÓDIGO FUNCIONA',
        defaultBottomText: 'PERO NO SABES POR QUÉ',
      },
      en: {
        name: 'Stressed Office Cat',
        defaultTopText: 'WHEN THE CODE WORKS',
        defaultBottomText: 'BUT YOU DONT KNOW WHY',
      },
      ja: {
        name: '困惑するオフィス猫',
        defaultTopText: 'コードが奇跡的に動いた時',
        defaultBottomText: 'でも理由は全く分からない',
      },
    },
  },
  {
    id: 'doge-meme',
    name: 'Classic Doge',
    url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&auto=format&fit=crop&q=80',
    category: 'Animals',
    defaultTopText: 'MUCH ARTIFICIAL',
    defaultBottomText: 'VERY INTELLIGENCE. WOW.',
    tags: ['doge', 'shiba', 'dog', 'wow', 'classic'],
    i18n: {
      es: {
        name: 'Clásico Doge',
        defaultTopText: 'MUCHA INTELIGENCIA',
        defaultBottomText: 'MUY ARTIFICIAL. GUAU.',
      },
      en: {
        name: 'Classic Doge',
        defaultTopText: 'MUCH ARTIFICIAL',
        defaultBottomText: 'VERY INTELLIGENCE. WOW.',
      },
      ja: {
        name: 'ドージ（Doge）',
        defaultTopText: 'とても人工知能',
        defaultBottomText: 'すごく賢い。ワン。',
      },
    },
  },
  {
    id: 'thinking-person',
    name: 'Smart Thinking / Big Brain',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    category: 'Reaction',
    defaultTopText: 'YOU CANNOT HAVE SYNTAX ERRORS',
    defaultBottomText: 'IF YOU NEVER WRITE CODE',
    tags: ['thinking', 'smart', 'brain', 'logic', 'roll safe'],
    i18n: {
      es: {
        name: 'Mente Brillante / Pensador',
        defaultTopText: 'NO PUEDES TENER BUGS',
        defaultBottomText: 'SI NUNCA ESCRIBES CÓDIGO',
      },
      en: {
        name: 'Smart Thinking / Big Brain',
        defaultTopText: 'YOU CANNOT HAVE SYNTAX ERRORS',
        defaultBottomText: 'IF YOU NEVER WRITE CODE',
      },
      ja: {
        name: 'ひらめいた男',
        defaultTopText: '構文エラーは発生しない',
        defaultBottomText: 'コードを書かなければ',
      },
    },
  },
  {
    id: 'dramatic-dog',
    name: 'Side-Eye Judgment Dog',
    url: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&auto=format&fit=crop&q=80',
    category: 'Animals',
    defaultTopText: 'ME LOOKING AT MY COMMIT MESSAGES',
    defaultBottomText: '"FIXED STUFF AGAIN 2"',
    tags: ['dog', 'side eye', 'judgment', 'funny', 'reaction'],
    i18n: {
      es: {
        name: 'Perro Juzgando',
        defaultTopText: 'YO MIRANDO MIS COMMITS DE GIT',
        defaultBottomText: '"CORREGIDO OTRA VEZ 2"',
      },
      en: {
        name: 'Side-Eye Judgment Dog',
        defaultTopText: 'ME LOOKING AT MY COMMIT MESSAGES',
        defaultBottomText: '"FIXED STUFF AGAIN 2"',
      },
      ja: {
        name: 'じと目の犬',
        defaultTopText: '自分のコミット履歴を見る私',
        defaultBottomText: '「修正2（最終版）」',
      },
    },
  },
  {
    id: 'coffee-fire',
    name: 'This Is Fine Dog',
    url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800&auto=format&fit=crop&q=80',
    category: 'Work & Tech',
    defaultTopText: 'PRODUCTION IS DOWN',
    defaultBottomText: 'THIS IS FINE ☕🔥',
    tags: ['fine', 'fire', 'dog', 'coffee', 'stress'],
    i18n: {
      es: {
        name: 'Perro en Llamas (This Is Fine)',
        defaultTopText: 'PRODUCCIÓN CAÍDA',
        defaultBottomText: 'TODO ESTÁ BIEN ☕🔥',
      },
      en: {
        name: 'This Is Fine Dog',
        defaultTopText: 'PRODUCTION IS DOWN',
        defaultBottomText: 'THIS IS FINE ☕🔥',
      },
      ja: {
        name: '炎の中の犬（全然オッケー）',
        defaultTopText: '本番サーバー落ちた',
        defaultBottomText: '問題なし ☕🔥',
      },
    },
  },
  {
    id: 'change-my-mind',
    name: 'Change My Mind',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    category: 'Work & Tech',
    defaultTopText: 'DARK MODE MAKES YOU 500% FASTER',
    defaultBottomText: 'CHANGE MY MIND',
    tags: ['change my mind', 'debate', 'table', 'opinion'],
    i18n: {
      es: {
        name: 'Hazme Cambiar de Opinión',
        defaultTopText: 'EL MODO OSCURO TE HACE 500% MÁS RÁPIDO',
        defaultBottomText: 'HAZME CAMBIAR DE OPINIÓN',
      },
      en: {
        name: 'Change My Mind',
        defaultTopText: 'DARK MODE MAKES YOU 500% FASTER',
        defaultBottomText: 'CHANGE MY MIND',
      },
      ja: {
        name: '異論は認める',
        defaultTopText: 'ダークモードは速度を500%上げる',
        defaultBottomText: '異論は認める',
      },
    },
  },
  {
    id: 'shocked-face',
    name: 'Surprised Reaction',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80',
    category: 'Reaction',
    defaultTopText: 'WHEN YOU DELETE ONE LINE',
    defaultBottomText: 'AND THE ENTIRE APP BREAKS',
    tags: ['shocked', 'surprised', 'pikachu', 'gasp', 'reaction'],
    i18n: {
      es: {
        name: 'Reacción de Sorpresa',
        defaultTopText: 'CUANDO BORRAS UNA LÍNEA',
        defaultBottomText: 'Y SE CAERCE TODA LA APLICACIÓN',
      },
      en: {
        name: 'Surprised Reaction',
        defaultTopText: 'WHEN YOU DELETE ONE LINE',
        defaultBottomText: 'AND THE ENTIRE APP BREAKS',
      },
      ja: {
        name: '驚く男',
        defaultTopText: '1行消しただけなのに',
        defaultBottomText: 'アプリ全体が爆発した時',
      },
    },
  },
  {
    id: 'success-kid',
    name: 'Success / Victory Punch',
    url: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=800&auto=format&fit=crop&q=80',
    category: 'Classic',
    defaultTopText: 'GUESSED THE PASSWORD',
    defaultBottomText: 'ON THE FIRST TRY',
    tags: ['success', 'victory', 'kid', 'fist bump', 'yes'],
    i18n: {
      es: {
        name: 'Niño Exitoso',
        defaultTopText: 'ADIVINÓ LA CONTRASEÑA',
        defaultBottomText: 'AL PRIMER INTENTO',
      },
      en: {
        name: 'Success / Victory Punch',
        defaultTopText: 'GUESSED THE PASSWORD',
        defaultBottomText: 'ON THE FIRST TRY',
      },
      ja: {
        name: 'ガッツポーズの赤ちゃん',
        defaultTopText: 'パスワードを一発で',
        defaultBottomText: '当てた瞬間',
      },
    },
  },
  {
    id: 'monk-meditation',
    name: 'Inner Peace / Zen',
    url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
    category: 'Trending',
    defaultTopText: 'CLOSING ALL 84 OPEN BROWSER TABS',
    defaultBottomText: 'INNER PEACE ACHIEVED 🧘‍♂️',
    tags: ['zen', 'peace', 'meditation', 'calm'],
    i18n: {
      es: {
        name: 'Paz Interior / Zen',
        defaultTopText: 'CERRAR LAS 84 PESTAÑAS DEL NAVEGADOR',
        defaultBottomText: 'PAZ INTERIOR ALCANZADA 🧘‍♂️',
      },
      en: {
        name: 'Inner Peace / Zen',
        defaultTopText: 'CLOSING ALL 84 OPEN BROWSER TABS',
        defaultBottomText: 'INNER PEACE ACHIEVED 🧘‍♂️',
      },
      ja: {
        name: '瞑想・心の平安',
        defaultTopText: '開いていた84個のタブを閉じる',
        defaultBottomText: '悟りの境地に達した 🧘‍♂️',
      },
    },
  },
  {
    id: 'business-handshake',
    name: 'Epic Handshake / Deal',
    url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&auto=format&fit=crop&q=80',
    category: 'Work & Tech',
    defaultTopText: 'FRONTEND DEVS 🤝 BACKEND DEVS',
    defaultBottomText: 'BLAMING THE NETWORK',
    tags: ['handshake', 'deal', 'agreement', 'team'],
    i18n: {
      es: {
        name: 'Apretón de Manos Épico',
        defaultTopText: 'FRONTEND DEVS 🤝 BACKEND DEVS',
        defaultBottomText: 'CULPAR A LA RED',
      },
      en: {
        name: 'Epic Handshake / Deal',
        defaultTopText: 'FRONTEND DEVS 🤝 BACKEND DEVS',
        defaultBottomText: 'BLAMING THE NETWORK',
      },
      ja: {
        name: '固い握手',
        defaultTopText: 'フロントエンド 🤝 バックエンド',
        defaultBottomText: '原因をネットワークのせいにする',
      },
    },
  },
];

export function getLocalizedTemplates(lang: Language): MemeTemplate[] {
  return MEME_TEMPLATES_RAW.map((tmpl) => {
    const loc = tmpl.i18n[lang] || tmpl.i18n.es;
    return {
      ...tmpl,
      name: loc.name,
      defaultTopText: loc.defaultTopText,
      defaultBottomText: loc.defaultBottomText,
    };
  });
}

export const MEME_TEMPLATES = getLocalizedTemplates('es');
