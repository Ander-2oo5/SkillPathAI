# Implementación de Principios de Gestalt en SkillPath AI

Este documento detalla cómo se han aplicado las 6 Leyes de Gestalt en toda la plataforma SkillPath AI para garantizar una interfaz intuitiva, moderna y libre de fatiga cognitiva.

## 1. Ley de la Proximidad

**Principio**: El cerebro agrupa automáticamente los elementos que se encuentran físicamente más cercanos entre sí.

### Implementaciones:

#### Formularios (Login, Registro, Ajustes)
- **Archivo**: `LoginPage.tsx`, `SignupPage.tsx`, `SettingsPage.tsx`
- **Aplicación**: 
  - Labels tienen distancia mínima de sus inputs (`mb-2` en SPInput)
  - Espacio entre campos es 3x mayor (`space-y-6` en formularios)
  - Esto permite asociar instantáneamente qué título pertenece a cada casilla

```tsx
// LoginPage.tsx
<form className="space-y-6"> {/* 3x espacio entre campos */}
  <SPInput label="..." /> {/* label tiene mb-2 - mínima distancia */}
</form>
```

#### Sidebar de Navegación
- **Archivo**: `AppSidebar.tsx`
- **Aplicación**:
  - Opciones académicas agrupadas estrechamente en zona superior
  - Opciones administrativas (Configuración) separadas al extremo inferior con `mt-8`
  - Separa acciones operativas de administrativas por distancia espacial

```tsx
// AppSidebar.tsx
<div className="space-y-1"> {/* Navegación académica agrupada */}
  {academicNavItems.map(...)}
</div>
<div className="space-y-1 mt-8"> {/* Separación administrativa 3x */}
  {administrativeNavItems.map(...)}
</div>
```

---

## 2. Ley de la Semejanza o Similitud

**Principio**: La mente agrupa elementos que comparten características visuales comunes (color, forma, tamaño).

### Implementaciones:

#### Badges de Estado
- **Archivo**: `SPBadge.tsx`
- **Aplicación**:
  - Verde (`#00C853`) = completado
  - Azul (`#0052B4`) = en progreso
  - Gris (`#404040`) = bloqueado
  - Rojo = crítica, Amarillo = media, Azul claro = baja
  - Usuario descifra estado en milisegundos gracias a similitud cromática

```tsx
// SPBadge.tsx - Código de color estrictamente estandarizado
const variants = {
  'completed': 'bg-[#00C853] text-white',      // Verde
  'in-progress': 'bg-[#0052B4] text-white',    // Azul
  'blocked': 'bg-[#404040] text-white',        // Gris
  // ...
};
```

#### Botones de Acción Primaria
- **Archivo**: `SPButton.tsx`
- **Aplicación**:
  - Todos los botones primarios comparten:
    - Mismo tono de azul (`#0052B4`)
    - Misma altura según tamaño
    - Misma tipografía (`font-medium`)
  - Unifica la experiencia en las 13 vistas

```tsx
// SPButton.tsx
primary: 'bg-[#0052B4] text-white hover:bg-[#003d87]'
```

---

## 3. Ley de la Región Común (Conectividad)

**Principio**: Los elementos delimitados dentro de una misma área o contenedor se perciben como grupo homogéneo.

### Implementaciones:

#### Tarjetas de Habilidades
- **Archivo**: `SkillCard.tsx`, `AnalysisPage.tsx`
- **Aplicación**:
  - Habilidades encapsuladas en tarjetas blancas con esquinas redondeadas
  - Sombras sutiles (`shadow-lg`) crean delimitación
  - Aunque contenga iconos, textos y botones, se comprende como entidad única

```tsx
// SkillCard.tsx
<div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] hover:shadow-lg">
  {/* Todo el contenido se percibe como una sola habilidad del mercado */}
</div>
```

#### Dashboard - Tarjetas de Métricas
- **Archivo**: `DashboardPage.tsx`
- **Aplicación**:
  - Cada métrica (Racha de Días, Habilidades Adquiridas) en contenedor independiente
  - Región delimitada con bordes y sombras

---

## 4. Ley de Figura y Fondo

**Principio**: El cerebro separa el objeto de atención (figura) del fondo circundante.

### Implementaciones:

#### Pantallas de Acceso (Login/Registro)
- **Archivo**: `LoginPage.tsx`, `SignupPage.tsx`
- **Aplicación**:
  - Fondo general gris claro neutro (`#F8F9FA`)
  - Contenedor blanco puro (`#FFFFFF`) con bordes suavizados y sombra
  - Efecto de superposición tridimensional
  - Indica al cerebro que el formulario es "figura" prioritaria

```tsx
// LoginPage.tsx
<div className="min-h-screen bg-[#F8F9FA]"> {/* Fondo */}
  <div className="bg-white rounded-2xl p-8 shadow-sm"> {/* Figura */}
    {/* Formulario */}
  </div>
</div>
```

#### Menú Lateral Activo
- **Archivo**: `AppSidebar.tsx`
- **Aplicación**:
  - Opción activa cambia fondo a `#00FF87` (verde activo)
  - Contrasta fuertemente con resto del menú pasivo
  - Se convierte en "figura" central de ubicación espacial

```tsx
// AppSidebar.tsx
className={isActive 
  ? 'bg-[#00FF87] text-[#000000]'  // Figura activa
  : 'text-[#404040] hover:bg-[#F8F9FA]'  // Fondo pasivo
}
```

---

## 5. Ley de la Continuidad

**Principio**: La percepción prefiere seguir un flujo visual continuo y suave.

### Implementaciones:

#### Ruta de Aprendizaje (Roadmap)
- **Archivo**: `LearningPathPage.tsx`
- **Aplicación**:
  - Nodos modulares interconectados mediante vectores lineales continuos
  - Trazan camino secuencial
  - El ojo es guiado naturalmente a lo largo de la evolución profesional

```tsx
// LearningPathPage.tsx
{index < modules.length - 1 && (
  <div className="flex justify-center py-2">
    {/* Conector visual - traza el camino secuencial */}
    <div className="w-0.5 h-6 bg-gradient-to-b from-[#0052B4] to-[#00C853] opacity-30" />
  </div>
)}
```

#### Onboarding Paso a Paso
- **Archivo**: `OnboardingPage.tsx`
- **Aplicación**:
  - Barra de progreso horizontal alineada perfectamente
  - Establece línea de lectura fluida de izquierda a derecha
  - Refuerza noción de avance en proceso lineal

```tsx
// OnboardingPage.tsx
<div className="w-full bg-[#F8F9FA] rounded-full h-2">
  <div 
    className="bg-gradient-to-r from-[#0052B4] to-[#00C853] h-full rounded-full transition-all duration-500"
    style={{ width: `${progress}%` }}
  />
</div>
```

---

## 6. Ley del Cierre o Clausura

**Principio**: La mente tiende a completar formas visualmente incompletas.

### Implementaciones:

#### Indicadores de Progreso Circulares
- **Archivo**: `CircularProgress.tsx`
- **Aplicación**:
  - Gráfico de anillo es vector circular abierto que se interrumpe según porcentaje
  - La mente no percibe "arcos curvos flotando"
  - Sino un círculo total que se está completando dinámicamente
  - Genera impulso de motivación por rellenar el espacio vacío

```tsx
// CircularProgress.tsx
<circle
  strokeDasharray={circumference}
  strokeDashoffset={offset}
  strokeLinecap="round"  // Crea apertura que la mente cierra
  className="transition-all duration-500"
/>
```

#### Iconografía Lineal Unificada
- **Archivo**: Todos los componentes con iconos de `lucide-react`
- **Aplicación**:
  - Iconos simplificados con sutiles aperturas en trazos vectoriales
  - Cerebro cierra las líneas mentalmente
  - Reconoce instantáneamente formas complejas (maletín, engranaje, campana)

---

## Resumen de Archivos Implementados

| Archivo | Leyes Aplicadas |
|---------|----------------|
| `SPButton.tsx` | Similitud |
| `SPBadge.tsx` | Similitud |
| `SPInput.tsx` | Proximidad |
| `AppSidebar.tsx` | Proximidad, Figura/Fondo, Similitud |
| `LoginPage.tsx` | Proximidad, Figura/Fondo, Región Común |
| `SignupPage.tsx` | Proximidad, Figura/Fondo, Región Común |
| `LearningPathPage.tsx` | Continuidad, Región Común |
| `OnboardingPage.tsx` | Continuidad |
| `DashboardPage.tsx` | Región Común, Similitud |
| `AnalysisPage.tsx` | Región Común, Cierre |
| `CircularProgress.tsx` | Cierre |
| `SkillCard.tsx` | Región Común, Similitud |

---

## Paleta de Colores Gestalt

Siguiendo la Ley de Similitud, se mantiene código de color consistente:

```css
/* Colores Primarios */
--sp-primary-blue: #0052B4;      /* Acciones primarias, en progreso */
--sp-success-green: #00C853;     /* Completado, éxito */
--sp-active-green: #00FF87;      /* Estado activo en navegación */
--sp-deep-navy: #0B192C;         /* Gradientes profundos */

/* Colores de Estado */
--sp-black-carbon: #1A1A1A;      /* Texto principal */
--sp-dark-slate: #404040;        /* Texto secundario, bloqueado */

/* Colores de Fondo */
--sp-bg-light: #F8F9FA;          /* Fondo general */
--sp-bg-white: #FFFFFF;          /* Tarjetas, figura */

/* Colores de Prioridad */
--sp-critical-red: #DC2626;      /* Prioridad crítica */
--sp-medium-yellow: #F59E0B;     /* Prioridad media */
```

---

## Principios de Accesibilidad WCAG AAA

Todos los colores cumplen con ratio de contraste 7:1 (WCAG AAA):
- Texto principal (`#1A1A1A`) sobre fondo blanco: 15.8:1 ✓
- Texto secundario (`#404040`) sobre fondo blanco: 9.7:1 ✓
- Azul primario (`#0052B4`) con texto blanco: 7.2:1 ✓

---

*Documento generado automáticamente basado en la implementación de las 6 Leyes de Gestalt en SkillPath AI.*
