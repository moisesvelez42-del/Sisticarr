/**
 * productos-data.js - Base de datos de productos para SistiCarr S.A.S
 * Utilizado por detalle.html para mostrar info dinámica de cada producto.
 */
const PRODUCTOS = {
  /* ===== CARROS NUEVOS ===== */
  'car1-001': {
    nombre: 'Toyota Corolla GR-S 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 89900000, precioOriginal: null, emoji: '🚗',
    gradiente: 'linear-gradient(135deg, #2c3e50, #4a6491)',
    imagen: '../assets/images/carnuevos/Corolla.png',
    descripcionDetallada: 'El Toyota Corolla GR-S 2025 eleva el estándar del sedán compacto con tecnología híbrida de última generación. Combina eficiencia de combustible excepcional con un diseño deportivo que lo hace reconocible en cualquier calle. Su interior premium con pantalla táctil de 12.3 pulgadas, sistema de sonido JBL de 9 parlantes y tapicería cuero-tela lo convierten en el compañero ideal tanto para la ciudad como para viajes largos.',
    specs: {'Motor': '1.8L Híbrido · 2ZR-FXE', 'Potencia': '122 HP combinados', 'Transmisión': 'CVT Automática', 'Tracción': 'Delantera (FWD)', 'Autonomía': 'Hasta 24 km/L', 'Colores': 'Gris Platino, Blanco Nube, Rojo Galapagos, Negro Ónix', 'Pantalla': '12.3" táctil + HUD', 'Seguridad': 'Toyota Safety Sense 3.0', 'Garantía': '3 años / 100.000 km', 'Año': '2025'}
  },
  'car1-002': {
    nombre: 'Ford Mustang GT 5.0 V8 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 185000000, precioOriginal: null, emoji: '🏎️',
    gradiente: 'linear-gradient(135deg, #c0392b, #1a1a1a)',
    imagen: '../assets/images/carnuevos/Mustang.png',
    descripcionDetallada: 'El Ford Mustang GT 5.0 V8 es la definición de muscle car americano. Con 450 caballos de fuerza rugiendo bajo el capó, este ícono del automobilismo combina herencia clásica con tecnología moderna. Sistema MagneRide de suspensión adaptativa, modos de conducción desde Normal hasta Track y el sonido inconfundible del V8 hacen de cada conducción una experiencia épica.',
    specs: {'Motor': 'V8 5.0L Ti-VCT', 'Potencia': '450 HP @ 7.000 RPM', 'Torque': '529 Nm @ 4.600 RPM', 'Transmisión': 'Manual 6 vel. / Auto 10 vel.', 'Tracción': 'Trasera (RWD)', '0-100 km/h': '4.4 segundos', 'Velocidad máx.': '249 km/h', 'Colores': 'Race Red, Shadow Black, Grabber Blue', 'Garantía': '3 años / 60.000 km', 'Año': '2025'}
  },
  'car1-003': {
    nombre: 'Renault Duster Intens 4x4 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 68500000, precioOriginal: null, emoji: '🚐',
    gradiente: 'linear-gradient(135deg, #f39c12, #e67e22)',
    imagen: '../assets/images/carnuevos/DusterI.png',
    descripcionDetallada: 'El Renault Duster Intens 4x4 es el SUV compacto perfecto para aventura sin sacrificar confort urbano. Tracción 4WD con modos 2WD, 4WD Auto y 4WD Lock. Motor turbo 1.3L con 156 HP, techo solar panorámico y sistema Easy Link con pantalla de 8". Su altura al piso de 210 mm lo hace capaz en cualquier terreno.',
    specs: {'Motor': '1.3L Turbo TCe 4x4', 'Potencia': '156 HP @ 5.500 RPM', 'Transmisión': 'Manual 6 vel.', 'Tracción': '4WD (2WD/4WD Auto/4WD Lock)', 'Ángulo de ataque': '31°', 'Altura al suelo': '210 mm', 'Colores': 'Azul Cosmos, Gris Highland, Blanco Glaciar', 'Pantalla': '8" Easy Link', 'Año': '2025', 'Garantía': '2 años / ilimitado km'}
  },
  'car1-004': {
    nombre: 'Hyundai Tucson N-Line 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 112000000, precioOriginal: null, emoji: '🚙',
    gradiente: 'linear-gradient(135deg, #2980b9, #1a5276)',
    imagen: '../assets/images/carnuevos/Tucson.png',
    descripcionDetallada: 'El Hyundai Tucson N-Line 2025 es la versión más deportiva del SUV coreano. Diseño exterior agresivo con detalles en rojo N-Line, motor 1.6T y tecnología avanzada. Incluye cámara 360° con vista de pájaro, Head-Up Display y Hyundai SmartSense con 8 tecnologías de seguridad activa.',
    specs: {'Motor': '1.6L Turbo GDi', 'Potencia': '177 HP @ 5.500 RPM', 'Transmisión': '7 vel. DCT', 'Tracción': 'AWD', 'Pantalla': '10.25" + Clúster 10.25"', 'Sonido': 'KRELL Premium 8 parlantes', 'Seguridad': 'SmartSense 8 tecnologías', 'Tapicería': 'Cuero perforado bicolor', 'Año': '2025', 'Garantía': '5 años / 100.000 km'}
  },
  'car1-005': {
    nombre: 'Mazda CX-60 Grand Touring 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 148000000, precioOriginal: null, emoji: '✨',
    gradiente: 'linear-gradient(135deg, #8e0000, #c0392b)',
    imagen: '../assets/images/carnuevos/Touring.png',
    descripcionDetallada: 'El Mazda CX-60 Grand Touring representa la cúspide de la filosofía KODO de Mazda. Diseñado con enfoque minimalista japonés: cuero Nappa bordado a mano, madera de nogal y audio BOSE de 12 parlantes. Motor 2.5L con Kinematic Posture Control para una dinámica verdaderamente premium.',
    specs: {'Motor': '2.5L Skyactiv-G', 'Potencia': '256 HP @ 6.000 RPM', 'Transmisión': 'Automática 8 vel.', 'Tracción': 'Mi-Drive AWD', 'Tapicería': 'Cuero Nappa artesanal', 'Audio': 'BOSE 12 parlantes', 'Pantalla': '12.3" + HMI rotativo', 'Colores': 'Azul Polaris, Rojo Alma, Platino', 'Año': '2025', 'Garantía': '3 años + 5 años motor'}
  },
  'car1-006': {
    nombre: 'Hyundai IONIQ 6 SE Long Range 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 219000000, precioOriginal: null, emoji: '⚡',
    gradiente: 'linear-gradient(135deg, #1abc9c, #0a3d2e)',
    imagen: '../assets/images/carnuevos/IONIQ.png',
    descripcionDetallada: 'El Hyundai IONIQ 6 SE es el sedán eléctrico más avanzado. Coeficiente aerodinámico Cx 0.21, el más bajo de su categoría. Batería de 77.4 kWh con arquitectura 800V: carga de 10% a 80% en 18 minutos. Plataforma E-GMP con distribución de peso 50/50 para dinámica perfecta.',
    specs: {'Tipo': '100% Eléctrico (AWD)', 'Potencia': '320 HP combinados', 'Torque': '605 Nm instantáneos', 'Batería': '77.4 kWh (800V)', 'Autonomía': '614 km (WLTP)', 'Carga rápida': '18 min. (10-80%) con 350kW', '0-100 km/h': '5.1 segundos', 'Pantalla': 'Dual 12" curvadas', 'Año': '2025', 'Garantía batería': '8 años / 160.000 km'}
  },
  'car1-007': {
    nombre: 'Toyota Land Cruiser GX 200 2025', categoria: 'Carros Nuevos', categoriaLink: 'carros1.html',
    precio: 265000000, precioOriginal: null, emoji: '🏔️',
    gradiente: 'linear-gradient(135deg, #2c3e50, #1a252f)',
    imagen: '../assets/images/carnuevos/Land.png',
    descripcionDetallada: 'El Toyota Land Cruiser GX 200 es la leyenda de la conquista todo terreno rediseñada para el siglo XXI. Motor V6 Diesel Twin-Turbo de 3.3L completamente nuevo. Suspensión independiente delantera, diferencial Torsen y sistema Kinetic Dynamic Suspension para ir donde ningún otro vehículo va.',
    specs: {'Motor': 'V6 Diesel 3.3L Twin-Turbo', 'Potencia': '309 HP @ 4.000 RPM', 'Torque': '700 Nm @ 1.600-2.600 RPM', 'Transmisión': 'Automática 10 vel.', 'Tracción': '4x4 Full-Time + reductora', 'Pasajeros': '7 asientos', 'Vadeo': '700 mm de profundidad', 'Año': '2025', 'Colores': 'Blanco Perla, Gris Graphite, Verde Bronze', 'Garantía': '3 años / 100.000 km'}
  },
  /* ===== CARROS USADOS ===== */
  'car2-001': {
    nombre: 'Toyota Corolla Gli 2021', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 45000000, precioOriginal: 52000000, emoji: '🚗',
    gradiente: 'linear-gradient(135deg, #7f8c8d, #2c3e50)',
    imagen: '../assets/images/carusados/Gli.png',
    descripcionDetallada: 'Ejemplar en estado excepcional, único dueño con historial completo en talleres Toyota autorizados. Carrocería sin golpes, interior inmaculado. Incluye revisión técnico-mecánica vigente hasta septiembre 2026, SOAT vigente y seguro todo riesgo transferible.',
    specs: {'Año': '2021', 'Kilometraje': '28.400 km', 'Motor': '1.6L MFi 16V', 'Transmisión': 'Automática CVT', 'Color': 'Gris Titanio Metalizado', 'Dueños': 'Único dueño', 'Estado mecánico': 'Excelente', 'Estado carrocería': 'Sin golpes, sin pintura', 'RTM vigente': 'Sep. 2026', 'Ubicación': 'Bogotá, D.C.'}
  },
  'car2-002': {
    nombre: 'Chevrolet Onix LTZ 2020', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 32500000, precioOriginal: 38000000, emoji: '🚙',
    gradiente: 'linear-gradient(135deg, #e74c3c, #922b21)',
    imagen: '../assets/images/carusados/Onix.png',
    descripcionDetallada: 'Chevrolet Onix LTZ versión tope de línea. Motor 1.2L turbo, el más eficiente de su segmento. Segundo dueño, tren motriz revisado, frenos nuevos. Ideal para ciudad con bajo consumo.',
    specs: {'Año': '2020', 'Kilometraje': '51.200 km', 'Motor': '1.2L Turbo Flex', 'Potencia': '116 HP', 'Transmisión': 'Automática 6 vel.', 'Color': 'Rojo Flama', 'Dueños': '2 dueños', 'Estado': 'Muy bueno', 'Extras': 'Cámara trasera, MyLink 8", control crucero', 'Ubicación': 'Bogotá (Suba)'}
  },
  'car2-003': {
    nombre: 'Renault Duster Intens 4x4 2020', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 62700000, precioOriginal: 71250000, emoji: '🚐',
    gradiente: 'linear-gradient(135deg, #1e3799, #4a69bd)',
    imagen: '../assets/images/carusados/Duster.png',
    descripcionDetallada: 'SUV compacto 4x4 en condiciones inmejorables. Única dueña, siempre con ACPM de calidad y serviciado en Renault autorizado. Carrocería perfecta, neumáticos casi nuevos. RTM vigente hasta diciembre 2026.',
    specs: {'Año': '2020', 'Kilometraje': '45.000 km', 'Motor': '1.6L 16V 4x4', 'Potencia': '114 HP', 'Tracción': '4WD selectiva', 'Color': 'Azul Cosmos Metalizado', 'Dueños': 'Única dueña', 'Estado': 'Excelente — revisado 60 puntos', 'Llantas': '20% desgaste', 'RTM': 'Dic. 2026'}
  },
  'car2-004': {
    nombre: 'Ford Mustang EcoBoost 2019', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 98000000, precioOriginal: 115000000, emoji: '🏎️',
    gradiente: 'linear-gradient(135deg, #1a1a1a, #e63946)',
    imagen: '../assets/images/carusados/Mustang.png',
    descripcionDetallada: 'Mustang EcoBoost importado de USA en 2019. Motor 2.3L turbo con 310 HP — consumo de 4 cilindros, corazón de V8. Performance Pack original: frenos Brembo, diferencial trasero, llantas 19". Revisión completa en taller especializado Ford.',
    specs: {'Año': '2019', 'Kilometraje': '62.500 km', 'Motor': '2.3L EcoBoost Turbo', 'Potencia': '310 HP', 'Transmisión': 'Manual 6 vel.', 'Color': 'Negro Onyx', 'Performance Pack': 'Sí (Brembo, LSD, 19")', 'Estado': 'Muy bueno', 'Import': 'USA — documentos legalizados', 'Precio': 'Negociable'}
  },
  'car2-005': {
    nombre: 'Mazda CX-5 Signature 2022', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 115000000, precioOriginal: 132000000, emoji: '✨',
    gradiente: 'linear-gradient(135deg, #1a3d6b, #2980b9)',
    imagen: '../assets/images/carusados/Cx-5.png',
    descripcionDetallada: 'Mazda CX-5 Signature tope de línea con solo 18.900 km. Único dueño, estado impecable. Todos los sistemas electrónicos perfectos. Cuero Nappa blanco, BOSE 10 parlantes, AWD, sunroof panorámico. Como nuevo.',
    specs: {'Año': '2022', 'Kilometraje': '18.900 km', 'Motor': '2.5L Skyactiv-G', 'Potencia': '189 HP', 'Tracción': 'AWD i-Activ', 'Tapicería': 'Cuero Nappa blanco', 'Audio': 'BOSE 10 parlantes', 'Dueños': 'Único dueño', 'Sunroof': 'Panorámico eléctrico', 'Estado': 'Impecable'}
  },
  'car2-006': {
    nombre: 'Toyota Hilux 4x4 SRX 2021', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 135000000, precioOriginal: 155000000, emoji: '🛻',
    gradiente: 'linear-gradient(135deg, #f0f0f0, #7f8c8d)',
    imagen: '../assets/images/carusados/Hilux.png',
    descripcionDetallada: 'Toyota Hilux SRX 2021 doble cabina. Motor diesel 2.8L con 204 HP y 500 Nm, ideal para trabajo y aventura. Cuero, pantalla Toyota Touch 2 de 8", cámara de reversa y control de descenso en pendientes.',
    specs: {'Año': '2021', 'Kilometraje': '38.000 km', 'Motor': 'Diesel 2.8L 1GD-FTV', 'Potencia': '204 HP', 'Torque': '500 Nm', 'Tracción': '4x4 Full + reductora', 'Color': 'Blanco Perla', 'Tapicería': 'Cuero negro', 'Carga útil': '1.055 kg', 'Estado': 'Muy bueno'}
  },
  'car2-007': {
    nombre: 'Hyundai i20 Active 2018', categoria: 'Carros Usados', categoriaLink: 'carros2.html',
    precio: 27000000, precioOriginal: 31000000, emoji: '🚕',
    gradiente: 'linear-gradient(135deg, #aab7b8, #7f8c8d)',
    imagen: '../assets/images/carusados/i20.png',
    descripcionDetallada: 'Hyundai i20 Active 2018, la opción ideal para primer vehículo. Motor 1.4L económico, transmisión automática, A/C, dirección asistida electrónica y Bluetooth. Revisado en taller Hyundai, todos los líquidos cambiados.',
    specs: {'Año': '2018', 'Kilometraje': '74.200 km', 'Motor': '1.4L MPI', 'Potencia': '100 HP', 'Transmisión': 'Automática 4 vel.', 'Color': 'Gris Perla', 'Dueños': '2 dueños', 'A/C': 'Frío a pleno', 'Bluetooth': 'Pantalla multifunción', 'Estado': 'Bueno'}
  },
  /* ===== PINTURAS ===== */
  'pin-001': {
    nombre: 'AutoColor Pro — Rojo Ferrari Metálico', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 159000, precioOriginal: null, emoji: '🎨',
    gradiente: 'linear-gradient(135deg, #e74c3c, #c0392b)',
    imagen: '../assets/images/pintura/FerrariMe.png',
    descripcionDetallada: 'AutoColor Pro Rojo Ferrari Metálico: la pintura profesional de mayor demanda en talleres especializados. Micropartículas metálicas de alta pureza para ese brillo profundo inconfundible. Base acuosa 2K bajo en VOC. Incluye endurecedor y diluyente de temperatura media.',
    specs: {'Marca': 'AutoColor Pro', 'Color': 'Rojo Ferrari (AC-2201)', 'Acabado': 'Metálico brillante', 'Tipo': 'Base acuosa 2K', 'Contenido': '1L + endurecedor + diluyente', 'Rendimiento': '10-12 m² por litro', 'Secado': '30 min. tacto · 12h completo', 'Compatibilidad': 'Universal', 'Temperatura': '15°C a 30°C', 'Certificación': 'ISO 1513:2023'}
  },
  'pin-002': {
    nombre: 'VelvetCoat — Negro Mate Premium', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 215000, precioOriginal: null, emoji: '🪣',
    gradiente: 'linear-gradient(135deg, #2c3e50, #34495e)',
    imagen: '../assets/images/pintura/pintucoat.png',
    descripcionDetallada: 'VelvetCoat Negro Mate Premium usa nanotecnología de partículas ultra-finas que crean una superficie uniforme, suave al tacto y resistente a la suciedad. No reflectante incluso bajo luz solar directa. El negro más profundo y elegante del mercado.',
    specs: {'Marca': 'VelvetCoat', 'Color': 'Negro Profundo (VC-001M)', 'Acabado': 'Mate no reflectante', 'Tipo': 'Base Solvente 2K', 'Contenido': '1.5 litros', 'Resistencia UV': 'Clase I (15 años)', 'Dureza': '3H (pencil test)', 'Aplicación': 'Pistola HVLP', 'Temperatura': '10°C a 40°C', 'Certificación': 'ISO 1513:2023'}
  },
  'pin-003': {
    nombre: 'PearlShine — Blanco Ártico Perlado', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 194400, precioOriginal: 270000, emoji: '💎',
    gradiente: 'linear-gradient(135deg, #ecf0f1, #bdc3c7)',
    imagen: '../assets/images/pintura/blacoP.png',
    descripcionDetallada: 'PearlShine Blanco Ártico: la pintura perlada de referencia para concursos de restauración. Las micropartículas de mica con TiO₂ crean un efecto nacarado 3D tridimensional que cambia según el ángulo. Exclusiva para vehículos de lujo y colección.',
    specs: {'Marca': 'PearlShine', 'Color': 'Blanco Ártico (PS-WH700)', 'Acabado': 'Perlado nacarado 3D', 'Tipo': 'Tricoat (base + perla + barniz)', 'Contenido': '1.5L (base + perla)', 'Efecto': 'Iridiscente blanco-plata-azul', 'Rendimiento': '8-10 m² por kit', 'Barniz': 'PearlShine ClearCoat HS+ recomendado', 'Capas': '3 capas finas', 'Precio kit completo': '$320.000 con barniz'}
  },
  'pin-004': {
    nombre: 'ChromeFluid — Azul Océano Metálico', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 178000, precioOriginal: null, emoji: '✨',
    gradiente: 'linear-gradient(135deg, #1a5276, #2980b9)',
    imagen: '../assets/images/pintura/AzulM.png',
    descripcionDetallada: 'ChromeFluid Azul Océano captura la profundidad del océano en pintura automotriz. Destellos plateados distribuidos crean efecto agua en movimiento. Seleccionada como Color del Año por 3 estudios de custom car consecutivamente.',
    specs: {'Marca': 'ChromeFluid', 'Color': 'Azul Océano (CF-4480)', 'Acabado': 'Metálico destellante bicolor', 'Tipo': 'Base solvente 2K bicapa', 'Contenido': '1 litro', 'Efecto': 'Plata sobre azul profundo', 'Temperatura': '15-35°C', 'Secado': '45 min. polvo · 16h completo', 'Resistencia': 'Ácidos débiles, gasolina, aceite', 'Diluyente': 'CF-Thinner 2040 (separado)'}
  },
  'pin-005': {
    nombre: 'ChameleonX — Púrpura/Verde Camaleón', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 450000, precioOriginal: null, emoji: '🌈',
    gradiente: 'linear-gradient(135deg, #8e44ad, #27ae60)',
    imagen: '../assets/images/pintura/camaleonVerde.png',
    descripcionDetallada: 'ChameleonX es la pintura más exclusiva de la colección. Pigmentos de cristal líquido que cambian de púrpura a azul a verde según el ángulo de visión. Cada aplicación es única e irrepetible. Incluye barniz ultra-brillante CXB-1.',
    specs: {'Marca': 'ChameleonX', 'Color': 'Camaleón Púrpura/Azul/Verde (CX-700)', 'Acabado': 'Efecto cromático camaleón', 'Tecnología': 'Cristal líquido orientado (LCP)', 'Contenido': '1 litro + barniz CXB-1', 'Colores visibles': 'Púrpura → Azul → Teal → Verde', 'Edición': 'Limitada', 'Aplicación': 'Especialista certificado recomendado', 'Incluye': 'Barniz + manual de aplicación', 'Precio': '$450.000 kit completo'}
  },
  'pin-006': {
    nombre: 'BasePura — Verde Selva Sólido', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 85000, precioOriginal: null, emoji: '🌿',
    gradiente: 'linear-gradient(135deg, #27ae60, #1e8449)',
    imagen: '../assets/images/pintura/verdeS.png',
    descripcionDetallada: 'BasePura Verde Selva: el sólido más vendido del catálogo. Ideal para retoques localizados o carrocería completa sin efectos especiales. Alta cobertura en 2 capas. Económico, práctico y de resultado profesional. Sin metales pesados.',
    specs: {'Marca': 'BasePura', 'Color': 'Verde Selva (BP-5500)', 'Acabado': 'Sólido liso', 'Tipo': 'Monocomponente base agua', 'Contenido': '1 litro', 'Rendimiento': '12-15 m² por litro', 'Capas': '2-3 capas', 'Tiempo entre capas': '20 minutos', 'Sin': 'Metales pesados, sin mercurio', 'Uso': 'Autos, motos, bicicletas, metal'}
  },
  'pin-007': {
    nombre: 'SandStone — Gris Cemento Mate', categoria: 'Pinturas', categoriaLink: 'pinturas.html',
    precio: 195000, precioOriginal: null, emoji: '🪨',
    gradiente: 'linear-gradient(135deg, #7f8c8d, #95a5a6)',
    imagen: '../assets/images/pintura/cementop.png',
    descripcionDetallada: 'SandStone Gris Cemento: acabado de textura arena para ese look urbano y arquitectónico. Micropartículas de cuarzo integradas crean superficie resistente a arañazos. Popular en pickups, SUV y vehículos comerciales.',
    specs: {'Marca': 'SandStone', 'Color': 'Gris Cemento (SS-990)', 'Acabado': 'Mate texturado arena', 'Tipo': 'Base solvente texturizada', 'Contenido': '2 litros', 'Textura': 'Rugosidad media (Ra 15-20 µm)', 'Resistencia': 'Arañazos, impactos, UV', 'Dilución': 'Listo para usar', 'Temperatura mín.': '10°C', 'Aplicación': 'Pistola airless o convencional'}
  },
  /* ===== REPUESTOS ===== */
  'rep-001': {
    nombre: 'Pastillas de Freno PerforMax Pro', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 89900, precioOriginal: 138300, emoji: '🛑',
    gradiente: 'linear-gradient(135deg, #e67e22, #d35400)',
    imagen: '../assets/images/repuestos/pastillasF.png',
    descripcionDetallada: 'Pastillas de freno PerforMax Pro de cerámica de alta densidad. Frenado progresivo incluso a altas temperaturas. Reducen el polvo de freno en 90% y minimizan ruido (squeal). Par completo con 4 pastillas.',
    specs: {'Marca': 'PerforMax', 'Tipo': 'Cerámica alta densidad', 'Compatibilidad': 'Renault Logan 2010-2023, Sandero 2012-2023, Duster 1.6L 2012-2023', 'Temperatura máx.': '650°C continuo / 900°C pico', 'Reducción polvo': '90% vs. estándar', 'Contenido': 'Par (4 pastillas)', 'Garantía': '12 meses o 25.000 km', 'Certificación': 'ECE R90', 'Código': 'PMX-R-2203', 'Eje': 'Delantero y trasero'}
  },
  'rep-002': {
    nombre: 'Filtro de Aire K&N Performance', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 45000, precioOriginal: null, emoji: '🔩',
    gradiente: 'linear-gradient(135deg, #3498db, #2980b9)',
    imagen: '../assets/images/repuestos/FiltroA.png',
    descripcionDetallada: 'Filtro K&N de algodón plisado lavable. Mayor flujo de aire (+15%) mientras filtra partículas de 0.3 micrones. Diseño reutilizable: la última inversión en filtros que necesitarás. Lavable cada 50.000 km.',
    specs: {'Marca': 'K&N Engineering', 'Tipo': 'Algodón plisado lavable', 'Compatibilidad': 'Toyota Corolla/Hilux/Fortuner 2018-2025', 'Mejora flujo': '+15% vs. OEM', 'Filtración': '99.97% — 0.3 micrones', 'Mantenimiento': 'Cada 50.000 km (Kit 99-5000)', 'Duración': 'Ilimitada con mantenimiento', 'Instalación': '5 minutos sin modificaciones', 'Código': 'KN-33-2984', 'Garantía': 'Millones de millas'}
  },
  'rep-003': {
    nombre: 'Amortiguadores Monroe Reflex — Par Delantero', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 198000, precioOriginal: 330000, emoji: '🌀',
    gradiente: 'linear-gradient(135deg, #8e44ad, #4a235a)',
    imagen: '../assets/images/repuestos/Amortiguadores.png',
    descripcionDetallada: 'Amortiguadores Monroe Reflex con válvula adaptativa que ajusta la amortiguación a las condiciones de la carretera en tiempo real. Máxima estabilidad en curvas, absorción perfecta en irregularidades. Par delantero plug-and-play.',
    specs: {'Marca': 'Monroe (Tenneco)', 'Modelo': 'Reflex Series', 'Eje': 'Delantero (par)', 'Compatibilidad': 'Chevrolet Spark 2010-2020, Aveo 2004-2017', 'Tecnología': 'Válvula Reflex adaptativa', 'Gas': 'Nitrógeno presurizado', 'Instalación': 'Directa OEM — sin modificaciones', 'Garantía': '12 meses', 'Incluye': 'Par completo (2 unidades)', 'Código': 'MN-G7099 + MN-G7100'}
  },
  'rep-004': {
    nombre: 'Batería Willard 90 Amp AGM', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 342000, precioOriginal: 488500, emoji: '🔋',
    gradiente: 'linear-gradient(135deg, #f39c12, #d35400)',
    imagen: '../assets/images/repuestos/bateria.png',
    descripcionDetallada: 'Batería AGM completamente sellada, libre de mantenimiento, instalable en cualquier posición. Ideal para vehículos Start-Stop, audio de alto rendimiento o climas extremos. 900 CCA para arranques seguros siempre.',
    specs: {'Marca': 'Willard (Remy Inc.)', 'Tipo': 'AGM — Absorbed Glass Mat', 'Capacidad': '90 Ah', 'CCA': '900 A (Cold Cranking)', 'Voltaje': '12V', 'Mantenimiento': 'Libre (sellada)', 'Ciclos': '+600 ciclos completos', 'Temperatura': '-40°C a +65°C', 'Compatibilidad': 'Universal — Toyota, Hyundai, Ford, Renault', 'Garantía': '24 meses — recambio gratuito'}
  },
  'rep-005': {
    nombre: 'Kit Filtros Completo — Toyota Corolla', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 124650, precioOriginal: 146600, emoji: '⚙️',
    gradiente: 'linear-gradient(135deg, #27ae60, #145a32)',
    imagen: '../assets/images/repuestos/kitF.png',
    descripcionDetallada: 'Kit con los tres filtros esenciales para Toyota Corolla: filtro de aire de alta filtración, filtro de aceite antiretorno y filtro de combustible de doble etapa. Calidad OEM — compatibilidad perfecta y protección óptima del motor.',
    specs: {'Incluye': 'Filtro aire + aceite + combustible', 'Compatibilidad': 'Toyota Corolla 1.8L/2.0L 2018-2022', 'Filtro aire': '99.5% eficiencia', 'Filtro aceite': 'Válvula antiretorno', 'Filtro combustible': 'Microfiltración 10 µm', 'Intervalo cambio': 'Cada 10.000 km', 'Garantía': '6 meses', 'Código': 'KF-TOY-COR-18-22', 'Ahorro vs. individual': '15%', 'Calidad': 'OEM Quality'}
  },
  'rep-006': {
    nombre: 'Pack Mantenimiento Completo Premium', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 311220, precioOriginal: 399000, emoji: '🛠️',
    gradiente: 'linear-gradient(135deg, #1a3d6b, #0a1f3a)',
    imagen: '../assets/images/repuestos/kitMa.png',
    descripcionDetallada: 'Servicio de mantenimiento preventivo más completo de SistiCarr. Insumos + revisión de 60 puntos en taller + diagnóstico OBD2 + purga de frenos. Para vehículos 2016-2024. Ahorra $87.780.',
    specs: {'Insumos': 'Filtro aceite + aire + habitáculo · Bujías NGK Iridium x4 · Aceite 5W-30 Full Sintético 4L', 'Servicio': 'Revisión 60 puntos · Diagnóstico OBD2 · Purga frenos', 'Compatibilidad': 'Gasolina 1.2L-2.0L — 2016-2024', 'Duración': '2-3 horas en taller', 'Garantía': '6 meses sobre mano de obra', 'Ahorro': '$87.780 vs. compra individual', 'Cita': 'Se agenda al comprar', 'Código': 'PACK-MTO-PREM-24', 'Precio normal': '$399.000', 'Descuento': '22%'}
  },
  'rep-007': {
    nombre: 'Kit Embrague Originale — Ford EcoSport', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 850000, precioOriginal: null, emoji: '🔄',
    gradiente: 'linear-gradient(135deg, #7f8c8d, #2c3e50)',
    imagen: '../assets/images/repuestos/embriage.png',
    descripcionDetallada: 'Kit de embrague OEM completo para Ford EcoSport 1.5L manual. Disco de embrague con muelles amortiguadores, plato de presión tipo diafragma y collarín. Compatible exclusivamente con caja MMT5 de 5 velocidades.',
    specs: {'Incluye': 'Disco + Plato de presión + Collarín', 'Compatibilidad': 'Ford EcoSport 1.5L — 2017-2023', 'Transmisión': 'Manual 5 vel. MMT5', 'Diámetro': '228 mm', 'Material': 'Orgánico alta fricción + muelles', 'Vida útil': '80.000-120.000 km', 'Instalación': 'Requiere alineador y elevador', 'Calidad': 'Mismo proveedor línea Ford', 'Garantía': '12 meses o 30.000 km', 'Código': 'KE-FRD-ECO-17'}
  },
  'rep-008': {
    nombre: 'Discos de Freno Brembo Sport — Par Trasero', categoria: 'Repuestos', categoriaLink: 'repuestos.html',
    precio: 280000, precioOriginal: null, emoji: '💨',
    gradiente: 'linear-gradient(135deg, #e74c3c, #922b21)',
    imagen: '../assets/images/repuestos/frenoBombo.png',
    descripcionDetallada: 'Discos Brembo Sport con ranura helicoidal que mejora evacuación de calor y gases durante frenado intensivo. Fundición gris de alta calidad con tratamiento Geomet® anticorrosión total. La elección de los entusiastas del automovilismo.',
    specs: {'Marca': 'Brembo (Italia)', 'Modelo': 'Sport Ranurado', 'Eje': 'Trasero (par)', 'Compatibilidad': 'Mazda 3 2019-2024, CX-5 2019-2024', 'Diámetro': '272 mm', 'Grosor': '11 mm', 'Material': 'Fundición gris GJL-150', 'Tratamiento': 'Geomet® anticorrosión', 'Temperatura máx.': '650°C continuo', 'Garantía': '18 meses o 40.000 km'}
  }
};
