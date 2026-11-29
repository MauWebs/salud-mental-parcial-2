export interface AudioTrack {
  id: string;
  unit: string;
  title: string;
  file: string;
  notes: string[];
}

export interface SummarySection {
  title: string;
  sub: string;
  blocks: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    note?: string;
  }>;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface Flashcard {
  unit: string;
  q: string;
  a: string;
}

export const TRACKS: AudioTrack[] = [
  {
    id: 'u1',
    unit: 'Unidad 1',
    title: 'Consumo Problemático de Sustancias',
    file: '/Audios_Explicados/Audio_01_Consumo_Problematico_de_Sustancias.mp3',
    notes: [
      '3 criterios: trabajo/hogar, peligro o continuar pese al daño.',
      '5 modelos: Ético-jurídico, Médico-sanitario, Psicosocial (esclavo), Sociocultural, Geopolítico.',
      'Depresores (bradicardia, apnea) vs. Estimulantes (midriasis, diaforesis, taquicardia).',
      'Reducción de daños (acompaña) vs. Abstencionismo (casi punitivo).'
    ]
  },
  {
    id: 'u2a',
    unit: 'Unidad 2 · Parte 1',
    title: 'Violencia General, Género y Doméstica',
    file: '/Audios_Explicados/Audio_02_Violencia_General_Genero_y_Domestica.mp3',
    notes: [
      'Modelo Ecológico: Identidad, Relación, Comunitario y Social.',
      'Circuito espacial visible (público, con registro) vs. oculto (privado, sin registro).',
      'Victimización secundaria: culpar o desconfiar de la víctima.',
      'Ciclo: Tensión → Violencia (2–24 h) → Remordimiento.'
    ]
  },
  {
    id: 'u2b',
    unit: 'Unidad 2 · Parte 2',
    title: 'Violencia Infantil, Escolar, Institucional y Laboral',
    file: '/Audios_Explicados/Audio_03_Violencia_Infantil_Escolar_Institucional_Salud_y_Laboral.mp3',
    notes: [
      'Maltrato prenatal: < 5 controles o consumo materno.',
      'Bebé zarandeado (trauma craneal/retina) y Munchausen (oculta abuso con jerga médica).',
      'Institucional: Negligencia (solo personal) vs. Abuso (incluye financiero).',
      'Mobbing: Ascendente, Horizontal (apoyo directivo) y Descendente.'
    ]
  },
  {
    id: 'u3',
    unit: 'Unidad 3',
    title: 'Discapacidad y Retraso Mental',
    file: '/Audios_Explicados/Audio_04_Discapacidad_y_Retraso_Mental.mp3',
    notes: [
      'Término correcto: Persona con discapacidad (Ley 26.378).',
      'OMS: Deficiencias + Limitaciones de actividad + Restricciones de participación.',
      'Retraso mental se manifiesta antes de los 18 años.',
      'CI: Profundo <25, Grave 25–40, Moderado 40–55, Leve 55–70, Liminar 70–85.'
    ]
  },
  {
    id: 'u4',
    unit: 'Unidad 4',
    title: 'Epilepsia y Estado Epiléptico',
    file: '/Audios_Explicados/Audio_05_Epilepsia_y_Estado_Epileptico.mp3',
    notes: [
      'Epilepsia = ≥2 convulsiones no provocadas.',
      'Parciales (80%): simples (conciencia conservada) vs. complejas (disminuida).',
      'Estado Epiléptico (>5 min práctica): Inicial Lorazepam IV; Establecido Fenitoína IV; Refractario UCI.',
      'Evitar >16 h despierto, alcohol, café/té y luces intensas.'
    ]
  },
  {
    id: 'u5',
    unit: 'Unidades 5 y 7',
    title: 'Demencia y Enfermedad de Alzheimer',
    file: '/Audios_Explicados/Audio_06_Demencia_y_Enfermedad_de_Alzheimer.mp3',
    notes: [
      'Olvido benigno (se queja el paciente) vs. patológico (se queja la familia).',
      'DEMENTIA: Drogas, Emocional, Metabólico, Eye, Normotensiva, Tumores, Infección SNC, Anemia.',
      'Vascular (escalonada) vs. Frontotemporal (más jóvenes, conductual).',
      'Alzheimer: Inhibidores colinesterasa + Terapia de Reminiscencia (TR).'
    ]
  },
  {
    id: 'u6',
    unit: 'Unidad 6',
    title: 'Enfermedad de Parkinson',
    file: '/Audios_Explicados/Audio_07_Enfermedad_de_Parkinson.mp3',
    notes: [
      'Pérdida de neuronas de dopamina en sustancia negra (no es demencia).',
      'Motores: temblor de reposo, rigidez, bradicinesia, hipomimia, micrografía, festinación.',
      '5 estadios: 1 unilateral → 5 invalidez total/caquexia.',
      'Fármacos: Levodopa+Carbidopa, Agonistas D2, Selegilina, Amantadina, Antimuscarínicos.'
    ]
  },
  {
    id: 'u8',
    unit: 'Unidad 8',
    title: 'Esquizofrenia y Trastorno Esquizoafectivo',
    file: '/Audios_Explicados/Audio_08_Esquizofrenia_y_Trastorno_Esquizoafectivo.mp3',
    notes: [
      'Bleuler primarios: asociación, ambivalencia, autismo, disociación ideoafectiva.',
      '6 formas: Paranoide, Hebefrénica, Catatónica, Simple, Indiferenciada, Residual.',
      '1ra gen (D2): pseudoparkinsonismo, acatisia, bradicinesia, discinesia tardía, SNM.',
      'Esquizoafectivo ≠ Esquizofrenia: psicosis + manía/depresión; más en mujeres.'
    ]
  },
  {
    id: 'u9',
    unit: 'Repaso Final',
    title: 'Ping-Pong de Preguntas Casi Seguras',
    file: '/Audios_Explicados/Audio_09_Repaso_Final_Preguntas_Seguras_de_Parcial.mp3',
    notes: [
      '12 preguntas habladas con pausa real para pensar antes de la respuesta.',
      'Ideal para repasar la noche previa o camino al examen.'
    ]
  }
];

export const SUMMARIES: SummarySection[] = [
  {
    title: '1. Consumo Problemático de Sustancias',
    sub: 'Criterios, términos, 5 modelos, SNC y embarazo',
    blocks: [
      {
        heading: '¿Cuándo es problemático?',
        bullets: [
          'Interfiere en las funciones del trabajo o el hogar.',
          'Pone a la persona en peligro.',
          'Continúa a pesar de sus consecuencias negativas.'
        ],
        paragraphs: ['Negación: mecanismo frecuente en usuarios y también en los profesionales sanitarios que los asisten.']
      },
      {
        heading: 'Términos clave',
        bullets: [
          'Uso: utilización continua o frecuente por diversas razones.',
          'Experimental: 1 a 3 veces en la vida y ≥1 año sin repetir (curiosidad, pertenencia).',
          'Abuso: supera la indicación médica o el consumo objetivo.',
          'Dependencia: nivel más grave; incluye tolerancia, abstinencia y uso compulsivo (física o psíquica).',
          'Tolerancia: el cuerpo requiere mayor dosis para sentir el efecto deseado.',
          'Toxicidad: efectos dañinos (sobredosis, combinación, alergias).',
          'Abstinencia: manifestaciones ante la ausencia del consumo.'
        ]
      },
      {
        heading: 'Los 5 modelos explicativos',
        bullets: [
          'Ético-jurídico: usuario como delincuente y víctima (eje ley/delito, prohibicionista).',
          'Médico-sanitario: usuario como enfermo (diagnosticar/medicar; poca escucha).',
          'Psicosocial: usuario como esclavo (foco en el sujeto y su malestar psíquico).',
          'Sociocultural: usuario como víctima del entorno socioeconómico (evasión).',
          'Geopolítico-estructural: droga como mercancía (oferta y demanda indivisibles).'
        ]
      },
      {
        heading: 'SNC, abordajes y embarazo',
        paragraphs: [
          'Depresores (benzodiacepinas, opioides, solventes): somnolencia, reactividad lenta, bradicardia y apnea.',
          'Estimulantes (cocaína, metanfetaminas, éxtasis): excitación, midriasis, diaforesis, euforia y taquicardia.',
          'Abstencionista (casi punitivo, alta recaída) vs. Reducción de daños (lógica sanitarista: acompaña autonomía y autoestima).',
          'Embarazo (1,5% consumo ilegal): Opioides (parto pretérmino, RPM, corioamnionitis, muerte perinatal); Cannabis (pretérmino, RCIU); Cocaína (desprendimiento de placenta, RPM, muerte perinatal); Anfetaminas (malformaciones cardíacas/neuromusculares, bajo peso).'
        ],
        note: 'En pág. 13 el apunte tipeó por error que la lógica sanitarista condena; en realidad acompaña y la punitiva condena.'
      }
    ]
  },
  {
    title: '2. Violencia',
    sub: 'OMS, género, doméstica, infantil, escolar, institucional y mobbing',
    blocks: [
      {
        heading: 'Definición OMS y Modelo Ecológico',
        paragraphs: [
          'OMS: uso intencional de fuerza física o poder con alta probabilidad de producir lesión, muerte, daño psicológico, desarrollo anormal o privación.',
          'Roles: víctima, victimario (agradable afuera, violento intramuros, no asume culpa) y testigos mudos.',
          'Modelo Ecológico (4 niveles): 1) Identidad, 2) Relación, 3) Comunitario, 4) Social.',
          'Violencia social: "la más violenta"; exclusión social, orden caníbal y mercado neoliberal.'
        ]
      },
      {
        heading: 'Violencia de género y doméstica',
        bullets: [
          'Modalidades: física, psicológica, sexual y económica.',
          'Circuito espacial: visible (público: hospitales/comisarías, con registro) vs. oculto (privado, sin registro).',
          'Victimización secundaria: desconfiar o culpar a la víctima al pedir ayuda.',
          'Ciclo (3 fases): 1) Acumulación de tensión, 2) Violencia aguda (2–24 h), 3) Remordimiento (desaparece con el tiempo).',
          'Mitos falsos: estrés/desempleo o alcohol como causa (solo agrava); masoquismo; "nunca los dejan".'
        ]
      },
      {
        heading: 'Infantil, Escolar, Institucional, Salud y Laboral',
        bullets: [
          'Infantil: maltrato prenatal (<5 controles o consumo), bebé zarandeado (trauma craneal/desprendimiento de retina), Munchausen (oculta abuso con jerga médica), abandono, explotación, mendicidad.',
          'Escolar: bullying (presencial reiterado) y ciberbullying. Alertas: miedo a ir, lesiones, mochila rota.',
          'Institucional (ancianos): negligencia (solo personal) vs. abuso (incluye financiero). Poder: infantilización, despersonalización, deshumanización, victimización. Factor: "vejismo" y 1 enfermero cada 5 residentes.',
          'Sistema de salud: psicológica (no informar diagnóstico/tto) y física (no calmar dolor, sujeciones innecesarias, privar agua/comida).',
          'Mobbing: ascendente (víctima jefe), horizontal (pares + dirección) y descendente (jefe a subordinado).'
        ]
      }
    ]
  },
  {
    title: '3. Discapacidad y Retraso Mental',
    sub: 'Derechos humanos, terminología, tipos y rangos de CI',
    blocks: [
      {
        heading: 'Enfoque de derechos',
        paragraphs: [
          'ONU 2006 / Argentina Ley 26.378 (2008): preámbulo + 50 artículos (accesibilidad, ajustes razonables, inclusión).',
          'OMS: abarca deficiencias (estructura/función), limitaciones de actividad y restricciones de participación.',
          'Correcto: Persona con discapacidad (o que vive con una condición de discapacidad). Incorrecto: discapacitado, inválido, minusválido, enfermito, capacidades especiales/diferentes.'
        ]
      },
      {
        heading: 'Tipos y Retraso Mental',
        bullets: [
          'Física: funciones motoras (hemiplejías, lesión medular, IC, Parkinson, Alzheimer avanzado).',
          'Psíquica: comportamiento adaptativo permanente (esquizofrenia, bipolar, depresión mayor, autismo, Asperger).',
          'Intelectual / RM: CI inferior + déficit en ≥2 áreas adaptativas, antes de los 18 años (Luckasson 2002).'
        ],
        paragraphs: ['Rangos de CI: Profundo <25 · Grave 25–40 · Moderado 40–55 · Leve 55–70 · Oligofrenia Liminar 70–85.']
      }
    ]
  },
  {
    title: '4. Epilepsia = Convulsiones',
    sub: 'Crisis parciales vs. generalizadas, Estado Epiléptico y cuidados',
    blocks: [
      {
        heading: 'Concepto y tipos de crisis',
        paragraphs: ['Una convulsión aislada no es epilepsia. Epilepsia requiere ≥2 convulsiones no provocadas por descarga eléctrica cerebral anómala.'],
        bullets: [
          'Parciales / focales (80%): simples (sin pérdida de conciencia) y complejas (con disminución de conciencia).',
          'Generalizadas (20%): no convulsivas (ausencias, atónicas) y convulsivas (tónico-clónicas, tónicas, clónicas, mioclónicas).'
        ]
      },
      {
        heading: 'Estado Epiléptico (EE) y cuidados',
        paragraphs: ['Riesgo de ahogo 15–19 veces mayor en ducha/natación; SUDEP (muerte súbita). EE: >30 min por consenso, pero >5 min en la práctica requiere urgencia.'],
        bullets: [
          'Medidas ABC: vía aérea, O₂, PA/ECG, 2 vías con SF, glucemia (bolo glucosa si hipoglucemia), Tiamina 100 mg IV en alcohólicos/desnutridos.',
          'EE Inicial: Lorazepam IV (alt. Diazepam/Midazolam).',
          'EE Establecido: Fenitoína IV (alt. Ácido Valproico IV).',
          'EE Refractario: UCI con anestesia.',
          'Epilepsia refractaria: falla a ≥2 antiepilépticos bien indicados. Evitar >16 h despierto, alcohol, café/té y luces intensas.'
        ]
      }
    ]
  },
  {
    title: '5. Demencia',
    sub: 'Olvido benigno vs. patológico, DSM-5, DEMENTIA y subtipos',
    blocks: [
      {
        heading: 'Olvido benigno vs. patológico',
        bullets: [
          'Benigno: datos irrelevantes, se queja la persona, evoca luego, consciente y se disculpa.',
          'Patológico: datos importantes recientes (situación completa), se queja la familia, no recuerda luego, minimiza.'
        ]
      },
      {
        heading: 'DSM-5, DEMENTIA y subtipos',
        paragraphs: [
          'Gravedad DSM-5: Leve (instrumentales), Moderado (básicas: comer/vestirse), Grave (dependencia total).',
          'Causas reversibles (DEMENTIA): Drogas, Emocional (depresión), Metabólico, Eye, Normotensiva (hidrocefalia), Tumores, Infección SNC, Anemia.',
          'Demencia Vascular: deterioro escalonado tras ACV. Demencia Frontotemporal (DFT): más jóvenes, inicio conductual (lenguaje procaz, hurtos, desinhibición).',
          'Conducta: wandering (vagabundeo/fugas), desinhibición, negativismo, delirio "mi casa no es mi casa".'
        ]
      }
    ]
  },
  {
    title: '6. Enfermedad de Parkinson',
    sub: 'Sustancia negra, clínica, 5 estadios y 5 fármacos',
    blocks: [
      {
        heading: 'Causa y clínica',
        paragraphs: ['No es una demencia. Pérdida progresiva de neuronas de dopamina en la sustancia negra (>70% mayores de 65 años).'],
        bullets: [
          'Motores: temblor en reposo, rigidez, bradicinesia, hipomimia (facies de máscara), micrografía, postura inclinada, festinación y bloqueos ("pies pegados").',
          'No motores: disfagia, estreñimiento, incontinencia, depresión, trastornos del sueño, sequedad ocular, bradifrenia.'
        ]
      },
      {
        heading: 'Estadios y farmacología',
        paragraphs: ['5 Estadios: 1 unilateral · 2 bilateral sin desequilibrio · 3 inestabilidad postural, independiente · 4 incapacidad grave, camina sin ayuda · 5 cama/silla, caquexia.'],
        bullets: [
          'Levodopa + Carbidopa: tratamiento fundamental (mejora rápido bradicinesia).',
          'Agonistas D2: Bromocriptina, Pergolida, Pramipexol, Cabergolina.',
          'IMAO-B: Selegilina. Amantadina (presináptico/NMDA).',
          'Antimuscarínicos: contraindicados en glaucoma, hipertrofia prostática y obstrucción intestinal.'
        ]
      }
    ]
  },
  {
    title: '7. Enfermedad de Alzheimer (EA)',
    sub: 'Reserva cerebral, 7 estadios, inhibidores y Reminiscencia',
    blocks: [
      {
        heading: 'Concepto y Reserva Cerebral',
        paragraphs: ['Forma más común de demencia (>65 años). A mayor reserva cerebral (educación/hábitos), más tarde aparecen los síntomas.']
      },
      {
        heading: 'Evolución (3 fases / 7 estadios)',
        bullets: [
          '1–3 (Pre-demencia): 1 normalidad; 2 queja muy leve; 3 deterioro cognitivo leve.',
          '4 (Fase 1): desorientación temporal, pierde memoria reciente, falla tareas complejas.',
          '5 (Fase 2): desorientación espacio-temporal, afecta memoria remota, trastornos conductuales.',
          '6 (Fase 3 grave): no reconoce familia, pierde habla, incontinencia urinaria y fecal.',
          '7 (Terminal): inmovilidad total, mutismo, alteración grave de deglución.'
        ]
      },
      {
        heading: 'Tratamiento y cuidados',
        paragraphs: [
          'Farmacológico: Inhibidores de la colinesterasa (acetilcolina) + antipsicóticos si trastornos de conducta.',
          'No farmacológico: estimulación cognitiva, rutinas, cerrar llaves de gas, retirar peligros y Terapia de Reminiscencia (TR) (evocar pasado para reforzar identidad y autoestima).'
        ]
      }
    ]
  },
  {
    title: '8. Esquizofrenia y Esquizoafectivo',
    sub: 'Bleuler, positivos/negativos, 6 formas y antipsicóticos',
    blocks: [
      {
        heading: 'Teorías y Bleuler',
        paragraphs: [
          'Teorías: 1) Hiperfunción dopaminérgica cerebral; 2) Psicológica. Inicio habitual fin de adolescencia.',
          'Bleuler primarios: falta de asociación, ambivalencia afectiva, autismo, disociación ideoafectiva. (Secundarios: alucinaciones, delirios, ideas autorreferenciales, automatismo).',
          'Positivos: alucinaciones, delirios, eco/difusión del pensamiento. Negativos: abulia, apatía, aplanamiento afectivo, retraimiento, descuido personal.'
        ]
      },
      {
        heading: '6 formas clínicas y tratamiento',
        bullets: [
          'Paranoide: delirios/alucinaciones sin alterar lenguaje.',
          'Desorganizada / Hebefrénica: juvenil, lenguaje/conducta incoherente.',
          'Catatónica: ≥2 motoras (mutismo, negativismo, ecolalia, ecopraxia, muecas).',
          'Simple: aislamiento y empobrecimiento sin delirios floridos.',
          'Indiferenciada y Residual (queda como defecto).'
        ],
        paragraphs: [
          'Efecto antipsicótico en 4–6 semanas (80% recae sin tratamiento).',
          '1ra gen (D2): pseudoparkinsonismo, acatisia, bradicinesia, discinesia tardía, síndrome neuroléptico maligno.',
          '2da gen (Olanzapina, Clozapina, Risperidona, Quetiapina, Ziprasidona): menos efectos motores y mejoran síntomas negativos.',
          'Trastorno Esquizoafectivo: enfermedad distinta a la esquizofrenia; combina psicosis + manía o depresión (tipos: maníaco, depresivo, mixto). Más frecuente en mujeres (tipo depresivo).'
        ]
      }
    ]
  }
];

export const QUIZ_DATA: QuizQuestion[] = [
  {q:'¿Cuándo el consumo de una sustancia se considera problemático?', opts:['Solo cuando la sustancia es ilícita','Cuando interfiere en trabajo/hogar, pone en peligro o continúa pese al daño','Únicamente si hay abstinencia física','Cuando se consume más de una vez al mes'], ans:1, exp:'Pág. 5: trabajo/hogar, peligro o continuar pese a consecuencias negativas.'},
  {q:'Un joven consumió marihuana 2 veces hace 2 años y no volvió a hacerlo. Es consumidor:', opts:['Ocasional','Habitual','Experimental','Intensivo'], ans:2, exp:'Experimental = 1 a 3 veces en la vida y ≥1 año sin repetir.'},
  {q:'El modelo que pone el foco en el sujeto y lo ve como "esclavo" de la droga es:', opts:['Ético-jurídico','Médico-sanitario','Psicosocial','Geopolítico-estructural'], ans:2, exp:'El modelo Psicosocial corre el foco de la sustancia al sujeto y su malestar psíquico.'},
  {q:'Paciente en guardia con excitación, pupilas dilatadas, diaforesis, euforia y taquicardia. Consumió:', opts:['Depresor del SNC','Estimulante del SNC','Solvente orgánico','Opioide'], ans:1, exp:'Los estimulantes producen midriasis, diaforesis, euforia, excitación y taquicardia.'},
  {q:'Complicación obstétrica asociada específicamente a la cocaína en el embarazo:', opts:['Solo RCIU sin riesgo placentario','Desprendimiento de placenta, RPM, parto prematuro y muerte perinatal','Exclusivamente malformaciones cardíacas','Ninguna en el 3er trimestre'], ans:1, exp:'La cocaína se asocia a desprendimiento de placenta, RPM, parto prematuro y muerte perinatal.'},
  {q:'Abordaje que trabaja autonomía, confianza y evita la supresión punitiva abrupta:', opts:['Modelo abstencionista','Modelo ético-jurídico','Modelo de reducción de daños','Lógica punitiva'], ans:2, exp:'Reducción de daños acompaña y fortalece la autonomía para evitar recaídas.'},
  {q:'¿Cuál es el cuarto nivel del Modelo Ecológico de la violencia?', opts:['Identidad','Relación','Comunitario','Social'], ans:3, exp:'1° Identidad, 2° Relación, 3° Comunitario, 4° Social.'},
  {q:'Mujer de clase alta atendida en clínica privada por violencia sin registro oficial. Forma parte del:', opts:['Circuito espacial visible','Circuito espacial oculto','Ciclo de remordimiento','Testigo mudo'], ans:1, exp:'Circuito espacial oculto = servicios privados sin registro oficial.'},
  {q:'Cuando el equipo de salud duda del relato de una víctima y la culpabiliza, incurre en:', opts:['Prevención secundaria','Circuito visible','Victimización secundaria','Abuso financiero'], ans:2, exp:'Victimización secundaria (revictimización).'},
  {q:'En el Ciclo de la Violencia Doméstica, la fase de disculpas y promesas se llama:', opts:['Acumulación de tensión','Violencia aguda','Remordimiento','Deshumanización'], ans:2, exp:'Fase 3 = Remordimiento (que con el tiempo desaparece).'},
  {q:'Sobre violencia doméstica, es VERDADERO que:', opts:['El alcohol es la causa directa','En parejas homosexuales hay igual nivel de violencia, pero denuncian menos por el estigma','El desempleo causa el maltrato','Las víctimas disfrutan los golpes'], ans:1, exp:'El alcohol no es la causa (la agrava); en parejas homosexuales hay igual nivel pero menor denuncia.'},
  {q:'Se considera maltrato prenatal cuando:', opts:['La embarazada tiene menos de 5 controles o consume sustancias','El bebé tiene bajo peso genético','La madre es menor de 18 años','Solo si hay golpes'], ans:0, exp:'Mínimo 5 controles prenatales o mamá que consume.'},
  {q:'Progenitor que oculta abuso evitando exploraciones y maneja mucha jerga médica:', opts:['Bebé zarandeado','Síndrome de Munchausen','Abandono educacional','Ciberbullying'], ans:1, exp:'Síndrome de Munchausen.'},
  {q:'En un geriátrico tratan a los ancianos como niños y dan servicios genéricos sin individualizar:', opts:['Abuso financiero y negligencia','Infantilización y despersonalización','Mobbing ascendente','Negativismo'], ans:1, exp:'Infantilización y despersonalización.'},
  {q:'En el mobbing, cuando un superior acosa sistemáticamente a un subordinado es:', opts:['Ascendente','Horizontal','Descendente','Institucional'], ans:2, exp:'Descendente = de nivel jerárquico superior hacia subordinados.'},
  {q:'Según la Ley 26.378 (ONU), la forma CORRECTA es:', opts:['Persona con capacidades diferentes','Discapacitado o inválido','Persona con discapacidad','Enfermito funcional'], ans:2, exp:'Persona con discapacidad.'},
  {q:'Un paciente con CI de 48 corresponde a Retraso Mental:', opts:['Profundo','Grave','Moderado','Leve'], ans:2, exp:'Moderado = CI entre 40 y 55.'},
  {q:'Sobre Epilepsia es CORRECTO:', opts:['Una sola convulsión confirma epilepsia','Las generalizadas son el 80%','Las parciales simples cursan SIN pérdida de conciencia','Las ausencias son solo en ancianos'], ans:2, exp:'Parciales = 80%; parciales simples conservan la conciencia.'},
  {q:'Fármaco de 1ra elección en Estado Epiléptico Inicial y en Establecido:', opts:['Fenitoína IV / Lorazepam IV','Lorazepam IV / Fenitoína IV','Anestesia UCI / Carbamazepina','Etosuximida / Pregabalina'], ans:1, exp:'EE Inicial: Lorazepam IV; EE Establecido: Fenitoína IV.'},
  {q:'Desde el punto de vista práctico, ¿desde cuántos minutos requiere emergencia una crisis?', opts:['Más de 5 minutos','Más de 30 minutos únicamente','Más de 60 minutos','Menos de 1 minuto'], ans:0, exp:'Consenso >30 min; en la práctica >5 min precisa tratamiento de emergencia.'},
  {q:'Desencadenante de crisis epiléptica a evitar:', opts:['Dormir 8 horas','Permanecer despierto >16 horas, alcohol y luces intensas','Tomar medicación a horario','Dieta equilibrada'], ans:1, exp:'>16 h despierto, alcohol, café/té, ejercicio excesivo y luces intensas.'},
  {q:'Adulto mayor que se queja él mismo de olvidar nombres, recuerda el hecho y luego evoca:', opts:['Olvido patológico','Demencia frontotemporal','Olvido benigno','Estadio 5 Alzheimer'], ans:2, exp:'Olvido benigno.'},
  {q:'En la nemotecnia DEMENTIA de causas reversibles, la "N" significa:', opts:['Neurosífilis','Normotensiva (hidrocefalia)','Neoplasia','Neuropatía'], ans:1, exp:'N = Hidrocefalia normotensiva.'},
  {q:'Demencia con deterioro ESCALONADO ligado a episodios cerebrovasculares:', opts:['Alzheimer','Frontotemporal','Vascular','Parkinson'], ans:2, exp:'Demencia Vascular.'},
  {q:'En Alzheimer, el Estadio 6 (grave) se caracteriza por:', opts:['Normalidad total','Quejas muy leves','No reconocer familia, pérdida verbal e incontinencia urinaria y fecal','Inmovilidad total y mutismo terminal (Estadio 7)'], ans:2, exp:'Estadio 6 = no reconoce familia e incontinencia doble; Estadio 7 = terminal.'},
  {q:'Fármacos en Alzheimer para favorecer comunicación de acetilcolina:', opts:['Antimuscarínicos','Inhibidores de la colinesterasa','IMAO-B','Levodopa + Carbidopa'], ans:1, exp:'Inhibidores de la colinesterasa.'},
  {q:'En Parkinson, tratamiento fundamental y grupo contraindicado en glaucoma e HBP:', opts:['Selegilina / Levodopa','Levodopa + Carbidopa / Antimuscarínicos','Amantadina / Pramipexol','Olanzapina / Carbidopa'], ans:1, exp:'Levodopa+Carbidopa es fundamental; Antimuscarínicos contraindicados en glaucoma, HBP y obstrucción intestinal.'},
  {q:'¿Cuál es un síntoma NEGATIVO de esquizofrenia?', opts:['Voces alucinatorias','Difusión del pensamiento','Abulia, aplanamiento afectivo y retraimiento social','Delirios de persecución'], ans:2, exp:'Abulia, aplanamiento afectivo y retraimiento son síntomas negativos.'},
  {q:'Paciente con mutismo, negativismo extremo y ecopraxia. Forma clínica:', opts:['Paranoide','Hebefrénica','Catatónica','Residual'], ans:2, exp:'Catatónica (≥2 alteraciones psicomotoras).'},
  {q:'Sobre antipsicóticos y Trastorno Esquizoafectivo:', opts:['1ra gen no da acatisia ni discinesia','Esquizoafectivo y esquizofrenia son iguales','2da gen (Olanzapina, Clozapina, Risperidona) mejoran síntomas negativos con menos efectos motores','Esquizoafectivo afecta más a hombres'], ans:2, exp:'2da gen reduce efectos extrapiramidales y mejora síntomas negativos; esquizoafectivo es distinto y más frecuente en mujeres.'}
];

export const FLASHCARDS: Flashcard[] = [
  {unit:'Consumo', q:'3 criterios de consumo problemático', a:'1) Interfiere en trabajo/hogar, 2) Pone en peligro, 3) Continúa pese a consecuencias negativas.'},
  {unit:'Consumo', q:'Tolerancia vs. Toxicidad vs. Abstinencia', a:'Tolerancia: pide más dosis. Toxicidad: daño orgánico. Abstinencia: síntomas al faltar la sustancia.'},
  {unit:'Consumo', q:'Los 5 Modelos de Consumo', a:'Ético-jurídico (delincuente/víctima), Médico (enfermo), Psicosocial (esclavo), Sociocultural (víctima), Geopolítico (mercancía).'},
  {unit:'Consumo', q:'Depresores vs. Estimulantes del SNC', a:'Depresores: somnolencia, bradicardia, apnea. Estimulantes: excitación, midriasis, diaforesis, taquicardia.'},
  {unit:'Consumo', q:'Abstencionista vs. Reducción de daños', a:'Abstencionista: suprime de golpe, alta recaída. Reducción de daños: acompaña, trabaja autonomía y evita recaídas.'},
  {unit:'Consumo', q:'Cocaína vs. Cannabis vs. Anfetaminas en embarazo', a:'Cocaína: desprendimiento placenta/RPM. Cannabis: RCIU. Anfetaminas: malformaciones cardíacas/neuromusculares.'},
  {unit:'Violencia', q:'4 niveles del Modelo Ecológico', a:'1) Identidad, 2) Relación, 3) Comunitario, 4) Social.'},
  {unit:'Violencia', q:'Circuito espacial visible vs. oculto', a:'Visible: hospitales/comisarías (con registro). Oculto: servicios privados (sin registro).'},
  {unit:'Violencia', q:'Victimización secundaria', a:'Cuando la institución desconfía o culpa a la víctima al pedir ayuda.'},
  {unit:'Violencia', q:'3 fases del Ciclo de la Violencia', a:'1) Acumulación de tensión, 2) Violencia aguda (2–24 h), 3) Remordimiento.'},
  {unit:'Violencia', q:'Indicadores de maltrato en Enfermería', a:'Lesiones en distintas fases, relato incompatible, pareja que no la deja sola, aislamiento.'},
  {unit:'Violencia', q:'Bebé zarandeado vs. Munchausen', a:'Zarandeado: trauma craneal o desprendimiento de retina. Munchausen: progenitor oculta abuso con mucha jerga médica.'},
  {unit:'Violencia', q:'Maltrato prenatal', a:'Menos de 5 controles prenatales o consumo materno.'},
  {unit:'Violencia', q:'Institucional: Negligencia vs. Abuso', a:'Negligencia: descuido pasivo (solo trabajadores). Abuso: acto activo (incluye abuso financiero).'},
  {unit:'Violencia', q:'Mobbing (3 tipos)', a:'Ascendente (víctima jefe), Horizontal (pares + dirección) y Descendente (jefe a subordinado).'},
  {unit:'Discapacidad', q:'Término correcto vs. incorrecto (Ley 26.378)', a:'Correcto: Persona con discapacidad. Incorrecto: inválido, discapacitado, capacidades especiales, enfermito.'},
  {unit:'Discapacidad', q:'3 dimensiones según la OMS', a:'Deficiencias (cuerpo), Limitaciones de actividad (tareas) y Restricciones de participación.'},
  {unit:'Discapacidad', q:'Rangos de CI en Retraso Mental', a:'Profundo <25 · Grave 25–40 · Moderado 40–55 · Leve 55–70 · Liminar 70–85 (antes de los 18 años).'},
  {unit:'Epilepsia', q:'Convulsión vs. Epilepsia', a:'1 convulsión aislada no es epilepsia; requiere ≥2 convulsiones no provocadas.'},
  {unit:'Epilepsia', q:'Crisis Parciales (80%): Simples vs. Complejas', a:'Simples: sin pérdida de conciencia. Complejas: con disminución de conciencia.'},
  {unit:'Epilepsia', q:'Crisis Generalizadas (20%)', a:'No convulsivas: Ausencias y Atónicas. Convulsivas: Tónico-clónicas, Tónicas, Clónicas y Mioclónicas.'},
  {unit:'Epilepsia', q:'Estado Epiléptico: tiempos', a:'Consenso >30 min; en la práctica >5 min precisa emergencia.'},
  {unit:'Epilepsia', q:'Protocolo EE: Inicial, Establecido y Refractario', a:'Inicial: Lorazepam IV. Establecido: Fenitoína IV. Refractario: UCI con anestesia.'},
  {unit:'Epilepsia', q:'Epilepsia refractaria y desencadenantes', a:'Falla a ≥2 fármacos. Evitar: >16 h despierto, alcohol, café/té, luces intensas.'},
  {unit:'Demencia', q:'Olvido benigno vs. patológico', a:'Benigno: irrelevante, se queja el paciente, recuerda luego. Patológico: reciente importante, se queja la familia, minimiza.'},
  {unit:'Demencia', q:'Nemotecnia D-E-M-E-N-T-I-A', a:'Drogas, Emocional, Metabólico, Eye, Normotensiva, Tumores, Infección SNC, Anemia.'},
  {unit:'Demencia', q:'Demencia Vascular vs. Frontotemporal', a:'Vascular: escalonada tras ACV. DFT: más jóvenes, debut conductual (hurtos, lenguaje procaz).'},
  {unit:'Demencia', q:'Reserva Cerebral y Terapia de Reminiscencia', a:'Reserva cerebral retrasa síntomas. TR: evocar recuerdos del pasado para identidad y autoestima.'},
  {unit:'Demencia', q:'Alzheimer Estadios 4, 5, 6 y 7', a:'4: desorientación temporal. 5: espacio-temporal y memoria remota. 6: no reconoce familia, incontinencia doble. 7: terminal.'},
  {unit:'Demencia', q:'Fármacos Alzheimer y seguridad', a:'Inhibidores de colinesterasa (+ antipsicóticos si conducta). Seguridad: cerrar llaves de gas, retirar peligros.'},
  {unit:'Parkinson', q:'Causa fisiopatológica', a:'Pérdida de neuronas productoras de dopamina en la sustancia negra.'},
  {unit:'Parkinson', q:'Síntomas motores clave', a:'Temblor en reposo, rigidez, bradicinesia, hipomimia, micrografía, festinación y bloqueo.'},
  {unit:'Parkinson', q:'5 Estadios del Parkinson', a:'1 unilateral · 2 bilateral · 3 inestabilidad postural · 4 incapacidad grave · 5 cama/caquexia.'},
  {unit:'Parkinson', q:'5 grupos farmacológicos', a:'Levodopa+Carbidopa, Agonistas D2, Selegilina (IMAO-B), Amantadina, Antimuscarínicos (NO en glaucoma/HBP).'},
  {unit:'Esquizofrenia', q:'2 Teorías etiológicas', a:'1) Bioquímica: hiperfunción dopaminérgica. 2) Psicológica: factor desencadenante.'},
  {unit:'Esquizofrenia', q:'4 síntomas primarios de Bleuler', a:'Falta de asociación, ambivalencia afectiva, autismo y disociación ideoafectiva.'},
  {unit:'Esquizofrenia', q:'Positivos vs. Negativos', a:'Positivos: alucinaciones, delirios, eco/difusión. Negativos: abulia, apatía, aplanamiento, aislamiento.'},
  {unit:'Esquizofrenia', q:'6 formas clínicas', a:'Paranoide (sin alterar lenguaje), Hebefrénica, Catatónica, Simple, Indiferenciada, Residual.'},
  {unit:'Esquizofrenia', q:'Efectos 1ra generación (bloqueo D2)', a:'Pseudoparkinsonismo, acatisia, bradicinesia, discinesia tardía y síndrome neuroléptico maligno.'},
  {unit:'Esquizofrenia', q:'Ventajas 2da generación', a:'Olanzapina, Clozapina, Risperidona, Quetiapina, Ziprasidona: menos efectos motores y mejoran síntomas negativos.'},
  {unit:'Esquizofrenia', q:'Tiempo de efecto y tasa sin tratamiento', a:'Efecto terapéutico en 4–6 semanas; 80% recae sin tratamiento.'},
  {unit:'Esquizofrenia', q:'Trastorno Esquizoafectivo', a:'Enfermedad distinta: psicosis + manía/depresión (tipos maníaco, depresivo, mixto); más en mujeres.'}
];

export const KEY_FIGURES: Array<[string, string]> = [
  ['Consumo ilegal en embarazo', '1,5%'],
  ['Violencia doméstica (edad pico)', '17 a 28 años'],
  ['Ciclo violencia (Fase 2 aguda)', '2 a 24 horas'],
  ['Maltrato prenatal', '< 5 controles'],
  ['Ley Discapacidad Argentina', 'Ley 26.378 (2008)'],
  ['Inicio Retraso Mental', 'Antes de los 18 años'],
  ['Diagnóstico Epilepsia', '≥ 2 convulsiones no provocadas'],
  ['Crisis Parciales vs. Generalizadas', '80% / 20%'],
  ['Estado Epiléptico (consenso / práctico)', '> 30 min / > 5 min'],
  ['Epilepsia refractaria', 'Falla a ≥ 2 fármacos'],
  ['Desencadenante privación sueño', '> 16 horas despierto'],
  ['Efecto antipsicóticos', '4 a 6 semanas'],
  ['Recaída sin antipsicóticos', '80%']
];
